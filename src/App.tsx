/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header } from './components/Header';
import { InventionDetail } from './components/InventionDetail';
import { StrategicView } from './components/StrategicView';
import { Footer } from './components/Footer';
import { INVENTIONS } from './data';

export default function App() {
  const [activeTab, setActiveTab] = useState<'inventions' | 'proposal'>('inventions');
  const [selectedInventionId, setSelectedInventionId] = useState<string>('snooper-scoop');

  const currentInvention = INVENTIONS.find((inv) => inv.id === selectedInventionId) || INVENTIONS[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white antialiased flex flex-col justify-between">
      <div>
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          selectedInvention={selectedInventionId}
          setSelectedInvention={setSelectedInventionId}
        />

        <main className="pb-16">
          {activeTab === 'inventions' ? (
            <InventionDetail key={currentInvention.id} invention={currentInvention} />
          ) : (
            <StrategicView />
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}

