# vgr-dropdown



<!-- Auto Generated Below -->


## Properties

| Property               | Attribute                 | Description | Type                  | Default     |
| ---------------------- | ------------------------- | ----------- | --------------------- | ----------- |
| `disabled`             | `disabled`                |             | `boolean`             | `false`     |
| `error`                | `error`                   |             | `string`              | `undefined` |
| `helpText`             | `help-text`               |             | `string`              | `undefined` |
| `info`                 | --                        |             | `VgrInfoContent`      | `undefined` |
| `label`                | `label`                   |             | `string`              | `undefined` |
| `multiple`             | `multiple`                |             | `boolean`             | `false`     |
| `optional`             | `optional`                |             | `boolean`             | `false`     |
| `options` _(required)_ | --                        |             | `VgrDropdownOption[]` | `undefined` |
| `placeholder`          | `placeholder`             |             | `string`              | `undefined` |
| `required`             | `required`                |             | `boolean`             | `false`     |
| `srOnlyDisabledReason` | `sr-only-disabled-reason` |             | `string`              | `undefined` |
| `value`                | --                        |             | `string[]`            | `[]`        |
| `vgrAriaLabel`         | `vgr-aria-label`          |             | `string`              | `undefined` |


## Events

| Event       | Description | Type                                |
| ----------- | ----------- | ----------------------------------- |
| `vgrChange` |             | `CustomEvent<{ value: string[]; }>` |


## Dependencies

### Depends on

- [vgr-help-icon-and-text](../vgr-help-icon-and-text)
- [vgr-icon](../vgr-icon)
- [vgr-checkbox](../vgr-checkbox)

### Graph
```mermaid
graph TD;
  vgr-dropdown --> vgr-help-icon-and-text
  vgr-dropdown --> vgr-icon
  vgr-dropdown --> vgr-checkbox
  vgr-help-icon-and-text --> vgr-icon
  vgr-checkbox --> vgr-icon
  style vgr-dropdown fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
