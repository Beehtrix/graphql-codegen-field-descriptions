# Read a description at run time

Look up a field's description from the generated map, either with keys known at compile time or with type and field names that arrive as strings.

## Known keys

```ts
import { FieldDescriptions } from './__generated__/descriptions.js';

export const help = FieldDescriptions.InventoryItem.reorderLevel;
```

TypeScript checks the keys. A type or field with no description isn't in the map, so naming it doesn't compile, and deleting a description from the schema breaks the code that used it.

## Names as strings

```ts
import { FieldDescriptions } from './__generated__/descriptions.js';

const types: Record<string, Record<string, string>> = FieldDescriptions;

export function getFieldDescription(typeName: string, fieldName: string): string | undefined {
  const fields = Object.hasOwn(types, typeName) ? types[typeName] : undefined;
  return fields && Object.hasOwn(fields, fieldName) ? fields[fieldName] : undefined;
}
```

It returns `undefined` for anything undescribed. `Object.hasOwn` needs `lib` ES2022; it keeps a field named `constructor` or `toString` from finding what every object inherits.

## Types of the keys

`FieldDescriptionMap` is `typeof FieldDescriptions`:

```ts
import { type FieldDescriptionMap, FieldDescriptions } from './__generated__/descriptions.js';

type DescribedItemField = keyof FieldDescriptionMap['InventoryItem'];

export function itemHelp(field: DescribedItemField): string {
  return FieldDescriptions.InventoryItem[field];
}
```

## Interface fallback

A type's entry holds only the descriptions written on that type. To fall back to its interface, look both up:

```ts
import { getFieldDescription } from './get-field-description.js';

export const idHelp =
  getFieldDescription('InventoryItem', 'id') ?? getFieldDescription('Node', 'id');
```

## Line breaks

A multi-line description keeps its `\n`, which HTML collapses to a space. Render it with `white-space: pre-line`, or as Markdown if that is what the schema's authors write.
