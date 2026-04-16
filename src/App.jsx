import { useState } from 'react'
import './App.css'
import logoGta from './assets/logo-gta.svg'
import grafico from './assets/grafico.svg';
import { ArrowLeft, LayoutGrid } from 'lucide-react';

export default function App() {
  return (
    <main>
      <section className="container">

        <header className="header">
          <button className="icon-btn">
            <ArrowLeft size={20} />
          </button>

          <h1>My Storage</h1>

          <button className="icon-btn">
            <LayoutGrid size={20} />
          </button>
        </header>

        {/* IMAGEM DO GRÁFICO */}
        <div className="grafico">
          <img src={grafico} alt="Gráfico de armazenamento" />
        </div>

      </section>
    </main>
  )
}