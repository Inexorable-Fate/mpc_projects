import Ajv, { type SchemaObject } from 'ajv'
import standaloneCode from 'ajv/dist/standalone'
import { program } from 'commander'
import fs from 'node:fs/promises'
import path from 'node:path'
import { parseTsconfig, TsConfigJson } from 'get-tsconfig'
import TJS from 'typescript-json-schema'

interface ValidatorConfig {
  action: 'validator'
  input: string
  type: string
  output: string
  ref: string
}

interface JSONConfig {
  action: 'json'
  input: string
  type: string
  output: string
}

const settings: TJS.PartialArgs = { required: true }

// Load compiler options from tsconfig.json.
const tsconfig = parseTsconfig('tsconfig.json')

if (!tsconfig) {
  throw new Error('Could not find tsconfig.json')
}

const compilerOptions: TsConfigJson.CompilerOptions =
  tsconfig.compilerOptions ?? {}

const sortObjectKeys = (_key: string, value: unknown) => {
  if (!(value instanceof Object) || Array.isArray(value)) return value

  return Object.keys(value)
    .sort()
    .reduce<Record<string, unknown>>((sorted, key) => {
      sorted[key] = (value as Record<string, unknown>)[key]
      return sorted
    }, {})
}

interface BuildSchema {
  program: TJS.Program
  filename: string
  type: string
}

interface SchemaResult {
  filename: string
  type: string
  schema: SchemaObject
}

const buildSchema = async ({
  program,
  filename,
  type,
}: BuildSchema): Promise<SchemaResult> => {
  const schema = TJS.generateSchema(program, type, settings, [filename])

  if (!schema) {
    throw new Error(
      `Failed to generate JSON schema for type '${type}' in '${filename}'`,
    )
  }

  return {
    filename,
    type,
    schema: schema as SchemaObject,
  }
}

const writeSchemaJson = async ({
  filename,
  schema,
}: {
  filename: string
  schema: SchemaResult
}) => {
  await fs.mkdir(path.dirname(filename), { recursive: true })
  await fs.writeFile(
    filename,
    JSON.stringify(schema.schema, sortObjectKeys, 2),
  )
}

const toTypeDefinition = (filename: string) => {
  const parts = path.parse(filename)

  return path.format({
    ...parts,
    base: undefined,
    ext: '.d.ts',
  })
}

interface WriteSchemaValidator {
  filename: string
  schema: SchemaResult
  ref: string
}

const writeSchemaValidator = async ({
  filename,
  schema,
  ref,
}: WriteSchemaValidator) => {
  const ajv = new Ajv({
    code: { source: true, esm: true },
  })

  ajv.addSchema(schema.schema, ref)

  const moduleCode = standaloneCode(ajv, {
    [ref]: ref,
  })

  await fs.mkdir(path.dirname(filename), { recursive: true })
  await fs.writeFile(filename, moduleCode)

  await writeSchemaValidatorType({ filename, schema, ref })
}

const writeSchemaValidatorType = async ({
  filename,
  schema,
  ref: name,
}: WriteSchemaValidator) => {
  const dir = path.relative(
    path.dirname(filename),
    path.dirname(schema.filename),
  )

  const importPath = `${dir.startsWith('..') ? '' : './'}${dir ? `${dir}/` : ''}${path.basename(schema.filename)}`

  await fs.writeFile(
    toTypeDefinition(filename),
    [
      `import type { ${schema.type} } from '${importPath}'`,
      '',
      `export declare function ${name}(data: unknown): data is ${schema.type};`,
      '',
    ].join('\n'),
  )
}

const validatorAction = async (
  input: string,
  type: string,
  output: string,
  ref: string,
) => {
  const filename = path.resolve(input)

  await writeSchemaValidator({
    schema: await buildSchema({
      program: TJS.getProgramFromFiles([filename], compilerOptions),
      filename,
      type,
    }),
    filename: path.resolve(output),
    ref,
  })
}

const jsonAction = async (
  input: string,
  type: string,
  output: string,
) => {
  const filename = path.resolve(input)

  await writeSchemaJson({
    schema: await buildSchema({
      program: TJS.getProgramFromFiles([filename], compilerOptions),
      filename,
      type,
    }),
    filename: path.resolve(output),
  })
}

const configAction = async (filename: string) => {
  const config: (ValidatorConfig | JSONConfig)[] = JSON.parse(
    await fs.readFile(filename, 'utf-8'),
  )

  await Promise.all(
    config.map(async item => {
      if (item.action === 'validator') {
        await validatorAction(
          item.input,
          item.type,
          item.output,
          item.ref,
        )
      } else if (item.action === 'json') {
        await jsonAction(
          item.input,
          item.type,
          item.output,
        )
      }
    }),
  )
}

program.name('build_json_schema')

program
  .command('validator <input> <type> <output> <ref>')
  .action(validatorAction)

program
  .command('json <input> <type> <output>')
  .action(jsonAction)

program
  .command('config <filename>')
  .action(configAction)

program.parse()
