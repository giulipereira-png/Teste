import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, Lock, ArrowLeft, Waves, Activity } from 'lucide-react';
import { usePhotos } from '../context/PhotosContext';
import { Logo } from '../components/Logo';
import { SyncDiagnosticCard } from '../components/SyncDiagnosticCard';
import { SyncDiagnosticModal } from '../components/SyncDiagnosticModal';

interface AdminPageProps {
  onBackToHome?: () => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({ onBackToHome }) => {
  const { openAdminModal, isAdminAuthenticated, currentAdminProfile } = usePhotos();
  const [diagnosticOpen, setDiagnosticOpen] = useState(false);
  const hasAutoOpenedRef = useRef(false);

  useEffect(() => {
    if (!hasAutoOpenedRef.current) {
      hasAutoOpenedRef.current = true;
      openAdminModal();
    }
  }, [openAdminModal]);

  const handleBack = () => {
    if (onBackToHome) {
      onBackToHome();
    } else {
      window.location.href = '/';
    }
  };

  return (
    <div className="min-h-screen bg-[#060e1c] text-white flex flex-col justify-between subpage-top-offset px-4 sm:px-8 pb-10">
      {/* Header */}
      <div className="max-w-6xl mx-auto w-full flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3 min-w-0">
          <Logo className="h-10 w-auto shrink-0" />
          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-bold font-serif text-[#f3e5ab] truncate">
              ACEDEP Natação Paralímpica
            </h1>
            <p className="text-xs text-slate-400 truncate">Portal de Gestão & Comissão Técnica</p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setDiagnosticOpen(true)}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[#d4af37] text-xs font-semibold transition-all border border-[#d4af37]/30 cursor-pointer"
            title="Verificar status da sincronização do banco de dados"
          >
            <Activity className="w-4 h-4" />
            <span className="hidden sm:inline">Diagnóstico Nuvem</span>
          </button>

          <button
            onClick={handleBack}
            className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-xs font-semibold transition-all border border-white/10 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar ao Site</span>
          </button>
        </div>
      </div>

      {/* Center Layout */}
      <div className="max-w-4xl mx-auto w-full my-8 space-y-6">
        {/* Center Action Box */}
        <div className="max-w-md mx-auto w-full p-6 sm:p-8 rounded-3xl bg-[#0c1f38] border border-[#d4af37]/30 shadow-2xl text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-[#d4af37]/20 border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37] mx-auto shadow-lg">
            {isAdminAuthenticated ? <Waves className="w-8 h-8" /> : <Lock className="w-8 h-8" />}
          </div>

          <div>
            <h2 className="text-xl font-bold font-serif text-white">
              {isAdminAuthenticated ? 'Painel Administrativo Ativo' : 'Acesso Restrito da Equipe'}
            </h2>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              {isAdminAuthenticated 
                ? `Conectado como: ${currentAdminProfile?.name || 'Administrador ACEDEP'}`
                : 'Área exclusiva para diretoria, professores e comissão técnica da ACEDEP.'}
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <button
              onClick={() => openAdminModal()}
              className="w-full py-3.5 px-4 rounded-xl bg-[#d4af37] hover:bg-[#b8952b] text-[#060e1c] font-bold text-xs uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{isAdminAuthenticated ? 'Abrir Painel Completo' : 'Digitar PIN / Senha de Acesso'}</span>
            </button>

            <button
              onClick={handleBack}
              className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-xs font-semibold transition-all border border-white/10 cursor-pointer"
            >
              Navegar no Site Público
            </button>
          </div>
        </div>

        {/* Live Diagnostics Card */}
        <div className="max-w-2xl mx-auto w-full">
          <SyncDiagnosticCard onOpenFullDiagnostic={() => setDiagnosticOpen(true)} />
        </div>
      </div>

      {/* Sync Diagnostic Modal */}
      <SyncDiagnosticModal isOpen={diagnosticOpen} onClose={() => setDiagnosticOpen(false)} />

      {/* Footer info */}
      <div className="max-w-6xl mx-auto w-full text-center text-[11px] text-slate-500 border-t border-white/5 pt-4">
        ACEDEP • Associação Cultural Especial Paradesportiva Paulista | Centro Paralímpico Brasileiro
      </div>
    </div>
  );
};
