import { bootstrapApplication } from '@angular/platform-browser'
import { Component } from '@angular/core'

// Storybook renders the components. This stub only keeps the Angular build
// target valid.
@Component({ selector: 'app-root', template: '' })
export class App {}

bootstrapApplication(App).catch((error) => console.error(error))
