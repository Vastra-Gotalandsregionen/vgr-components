import { Component, Host, h } from '@stencil/core';

let idCount = 0;

@Component({
  tag: 'vgr-dropdown',
  scoped: true,
})
export class VgrDropdown {
  private readonly componentId = `vgr-dropdown-${idCount++}`;

  render() {
    return <Host id={this.componentId}></Host>;
  }
}
