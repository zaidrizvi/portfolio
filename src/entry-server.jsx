import { renderToString } from 'react-dom/server'
import App from './App.jsx'
export { resume } from './data/resume.js'
export function render() { return renderToString(<App />) }
