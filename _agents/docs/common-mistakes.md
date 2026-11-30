# Common mistakes

Mistakes to avoid when generating and reading the map. Nearly all of them raise no error at generation: a description is just missing.

## Expecting input types without opting in

A form is usually backed by an `input` type, and those are left out by default, so its labels find nothing. Set `includeInputObjects`:

```ts
import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: './schema.graphql',
  generates: {
    './src/__generated__/descriptions.ts': {
      plugins: ['@cubicecho/graphql-codegen-field-descriptions'],
      config: { includeInputObjects: true },
    },
  },
};

export default config;
```

## Expecting a type to inherit its interface's descriptions

```graphql
interface Node {
  "Stable, opaque identifier."
  id: ID!
}

type InventoryItem implements Node {
  id: ID!
}
```

`FieldDescriptions.Node.id` exists and `FieldDescriptions.InventoryItem.id` doesn't. Describe the field on the implementing type too, or look up both ([reading-descriptions.md](reading-descriptions.md#interface-fallback)).

## Looking for anything but a field's description

Descriptions of types, enums, enum values, unions, scalars and field arguments are not in the map, and no option adds them. Read those from the schema itself.

## Indexing with a string and no check

Undescribed fields and types are missing, not empty strings, so `map[typeName][fieldName]` throws on a type with no described field. Names every object inherits cause the opposite: `map.InventoryItem?.constructor` is a function, not `undefined`. Use the `getFieldDescription` helper in [reading-descriptions.md](reading-descriptions.md#names-as-strings).

## Documenting the schema with `#` comments

A `#` comment is not a description. Use `"..."` or `"""..."""` above the field.

## Generating from an introspection result without descriptions

Introspection JSON made with `descriptions: false` gives `{}`. Generate from the SDL, or from introspection that keeps descriptions.

## Misspelling an option

Unknown keys are ignored: `exportname: 'Docs'` still emits `FieldDescriptions`. Add `satisfies FieldDescriptionsPluginConfig` ([config.md](config.md)).

## Using a reserved word as a name

`exportName: 'class'` passes validation and writes a file that doesn't compile. Pick a name that isn't reserved.
