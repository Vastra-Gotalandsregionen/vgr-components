# vgr-file-upload



<!-- Auto Generated Below -->


## Properties

| Property               | Attribute                 | Description | Type      | Default      |
| ---------------------- | ------------------------- | ----------- | --------- | ------------ |
| `accept`               | `accept`                  |             | `string`  | `undefined`  |
| `buttonText`           | `button-text`             |             | `string`  | `'Välj fil'` |
| `disabled`             | `disabled`                |             | `boolean` | `false`      |
| `label`                | `label`                   |             | `string`  | `undefined`  |
| `multiple`             | `multiple`                |             | `boolean` | `false`      |
| `name`                 | `name`                    |             | `string`  | `undefined`  |
| `srOnlyDisabledReason` | `sr-only-disabled-reason` |             | `string`  | `undefined`  |
| `vgrAriaLabel`         | `vgr-aria-label`          |             | `string`  | `undefined`  |


## Events

| Event       | Description | Type                              |
| ----------- | ----------- | --------------------------------- |
| `vgrChange` |             | `CustomEvent<{ files: File[]; }>` |


## Dependencies

### Depends on

- [vgr-button](../vgr-button)
- [vgr-icon](../vgr-icon)

### Graph
```mermaid
graph TD;
  vgr-file-upload --> vgr-button
  vgr-file-upload --> vgr-icon
  vgr-button --> vgr-icon
  style vgr-file-upload fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
