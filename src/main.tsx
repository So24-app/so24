import React from 'react';
import ReactDOM from 'react-dom/client';
import { I18nextProvider } from 'react-i18next';
import { App } from './App.tsx';
import { GameStateContextProvider } from '@Contexts/GameStateContext.tsx';
import { i18n } from './i18n';
import './styles/main.scss';

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <GameStateContextProvider>
            <I18nextProvider i18n={i18n} defaultNS="translation">
                <App />
            </I18nextProvider>
        </GameStateContextProvider>
    </React.StrictMode>,
);
