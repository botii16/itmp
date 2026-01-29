import { useState } from 'react'
import './App.css'
import List from './List'
import Create from './Create'
import Mod from './Mod'
import Del from './Del'
import Single from './Single'

function App() {
  const [activeTab, setActiveTab] = useState('list')

  const tabs = [
    { id: 'list', label: 'Lista'},
    { id: 'single', label: 'Keresés (GET id)'},
    { id: 'create', label: 'Létrehozás (POST)'},
    { id: 'mod', label: 'Módosítás (PUT)'},
    { id: 'del', label: 'Törlés (DELETE)'}
  ]

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>ITMP API Manager</h1>
        <p className="api-endpoint">Végpont: https://itmp.sulla.hu/users</p>
      </header>

      <nav className="tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-label">{tab.label}</span>
          </button>
        ))}
      </nav>

      <main className="content">
        {activeTab === 'list' && <List />}
        {activeTab === 'single' && <Single />}
        {activeTab === 'create' && <Create />}
        {activeTab === 'mod' && <Mod />}
        {activeTab === 'del' && <Del />}
      </main>
    </div>
  )
}

export default App
