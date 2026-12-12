import {Theme} from '@astryxdesign/core/theme';
import {themes, defaultThemeSlug} from '../astryx-themes';
import Home from './pages/home';

export default function App() {
  return <Theme theme={themes[defaultThemeSlug]} mode="light"><Home/></Theme>;
}
