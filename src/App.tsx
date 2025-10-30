import { Route, Routes } from 'react-router'
import './App.css'
import AuthPage from './pages/AuthPage'

function App() {

	return (
		<>
			<Routes>
				<Route path="auth" element={<AuthPage/>}/>
				<Route path="/"/>
			</Routes>
		</>
	)
}

export default App
