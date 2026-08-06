import { Header } from './components/Header'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Hero } from './sections/Hero'
import { Services } from './sections/Services'
import { Skills } from './sections/Skills'
import { Stats } from './sections/Stats'
import { Works } from './sections/Works'
import './styles.css'

export default function App() { return <><Header/><main><Hero/><Stats/><Works/><Skills/><Services/><About/><Contact/></main><footer><a className="brand" href="#home"><span className="brand-mark">H</span>Hiroyuki Works</a><nav><a href="#works">制作実績</a><a href="#contact">Contact</a><a href="https://github.com/hiroyuki-gpu">GitHub</a><a href="https://x.com/hiroyukiGPU">X</a></nav><small>© {new Date().getFullYear()} Hiroyuki Works</small></footer></> }
