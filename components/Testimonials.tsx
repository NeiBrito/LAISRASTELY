import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../constants';
import { Star, Quote, Trash2, Lock, Unlock, X, User, MessageSquare, Plus, Calendar, Save } from 'lucide-react';
import Button from './Button';

interface Review {
  id: string;
  name: string;
  text: string;
  rating: number;
  date: string;
}

const Testimonials: React.FC = () => {
  // Estado dos Depoimentos
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoaded, setIsLoaded] = useState(false); // Controle para evitar sobrescrita inicial
  
  // Estado do Formulário Público
  const [publicReview, setPublicReview] = useState({ name: '', text: '', rating: 5 });
  
  // Estado Administrativo
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false); // Modal para adicionar manualmente
  
  // Estado para Adição Manual (Admin)
  const [manualReview, setManualReview] = useState({ name: '', text: '', rating: 5, date: '' });

  // Estado de Login
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState(false);

  // Função auxiliar para gerar IDs únicos
  const generateUniqueId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  };

  // Carregar dados iniciais (LocalStorage ou Constantes)
  useEffect(() => {
    const savedReviews = localStorage.getItem('lais_rastely_reviews');
    if (savedReviews) {
      try {
        setReviews(JSON.parse(savedReviews));
      } catch (e) {
        console.error("Erro ao ler depoimentos:", e);
        // Fallback se o JSON estiver corrompido
        const initialData = TESTIMONIALS.map(t => ({
          ...t,
          date: new Date().toLocaleDateString()
        }));
        setReviews(initialData);
      }
    } else {
      const initialData = TESTIMONIALS.map(t => ({
        ...t,
        date: new Date().toLocaleDateString()
      }));
      setReviews(initialData);
    }
    
    // Verificar sessão de admin existente
    const adminSession = localStorage.getItem('lais_admin_session');
    if (adminSession === 'true') setIsAdmin(true);

    setIsLoaded(true); // Marca como carregado para habilitar o salvamento
  }, []);

  // Salvar sempre que houver alteração, MAS apenas após o carregamento inicial
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('lais_rastely_reviews', JSON.stringify(reviews));
    }
  }, [reviews, isLoaded]);

  // --- ESCUTA DE EVENTOS (Requisito Técnico: document.addEventListener) ---
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Verifica se o clique foi no botão de deletar (ou elemento interno dele)
      const btnDelete = target.closest('.btn-delete');
      
      if (btnDelete) {
        e.preventDefault();
        e.stopPropagation();

        // 1. Verificação de Segurança (Lendo diretamente do storage para evitar stale closures)
        const isSessionActive = localStorage.getItem('lais_admin_session') === 'true';
        
        if (!isSessionActive) {
           alert("Ação restrita a administradores.");
           return;
        }

        // 2. Captura do ID
        const idParaDeletar = btnDelete.getAttribute('data-id');

        if (idParaDeletar) {
          // 3. Confirmação
          const confirmacao = window.confirm('Tem certeza que deseja excluir?');
          
          if (confirmacao) {
            // 4. Lógica de Remoção e Atualização Visual
            setReviews((currentReviews) => {
              const novaLista = currentReviews.filter(r => String(r.id) !== String(idParaDeletar));
              
              // 5. Atualização do Banco de Dados Local
              localStorage.setItem('lais_rastely_reviews', JSON.stringify(novaLista));
              
              return novaLista;
            });
          }
        }
      }
    };

    document.addEventListener('click', handleGlobalClick);

    // Cleanup para evitar duplicação de event listeners
    return () => {
      document.removeEventListener('click', handleGlobalClick);
    };
  }, []);

  // --- Handlers Públicos ---
  const handlePublicSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!publicReview.name || !publicReview.text) return;

    const reviewToAdd: Review = {
      id: generateUniqueId(),
      name: publicReview.name,
      text: publicReview.text,
      rating: publicReview.rating,
      date: new Date().toLocaleDateString()
    };

    setReviews(prev => [reviewToAdd, ...prev]);
    setPublicReview({ name: '', text: '', rating: 5 });
    alert('Obrigada! Seu depoimento foi enviado com sucesso.');
  };

  // --- Handlers Administrativos ---

  const handleLogin = () => {
    if (passwordInput === '123456') {
      setIsAdmin(true);
      localStorage.setItem('lais_admin_session', 'true');
      setShowAdminLogin(false);
      setPasswordInput('');
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem('lais_admin_session');
  };

  const handleManualAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualReview.name || !manualReview.text) return;

    const reviewToAdd: Review = {
      id: generateUniqueId(),
      name: manualReview.name,
      text: manualReview.text,
      rating: manualReview.rating,
      // Usa a data escolhida ou a data atual
      date: manualReview.date ? new Date(manualReview.date).toLocaleDateString() : new Date().toLocaleDateString()
    };

    setReviews(prev => [reviewToAdd, ...prev]);
    setManualReview({ name: '', text: '', rating: 5, date: '' });
    setShowAddModal(false);
  };

  return (
    <section 
      id="depoimentos" 
      className="relative py-24 bg-cover bg-center bg-fixed"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=2000&auto=format&fit=crop')"
      }}
    >
      {/* Overlay Escuro */}
      <div className="absolute inset-0 bg-chocolate-950/80 backdrop-blur-[2px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabeçalho */}
        <div className="text-center mb-12 relative">
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-4 drop-shadow-md">Experiências Reais</h2>
          <p className="text-white/90 font-light text-lg mb-6">Compartilhe sua transformação conosco.</p>
          
          {/* Painel de Controle ADM (Visível apenas quando logado) */}
          {isAdmin && (
            <div className="animate-fade-in-up bg-white/10 backdrop-blur-md border border-gold-500/50 p-4 rounded-xl max-w-md mx-auto mb-8 flex items-center justify-between">
              <div className="flex items-center gap-2 text-gold-400">
                <Lock className="w-4 h-4" />
                <span className="text-sm font-bold uppercase tracking-wider">Modo Administrador</span>
              </div>
              <button 
                onClick={() => setShowAddModal(true)}
                className="bg-gold-500 hover:bg-gold-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors shadow-lg"
              >
                <Plus className="w-4 h-4" /> Novo Depoimento
              </button>
            </div>
          )}
        </div>

        {/* Formulário Público (Sempre visível para clientes) */}
        {!isAdmin && (
          <div className="max-w-2xl mx-auto mb-16 bg-white/95 backdrop-blur-md rounded-xl p-6 md:p-8 shadow-2xl border border-gold-300">
            <h3 className="text-xl font-serif text-chocolate-900 mb-6 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-brand-button" />
              Deixe seu comentário
            </h3>
            
            <form onSubmit={handlePublicSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <User className="absolute top-3 left-3 w-5 h-5 text-chocolate-300" />
                  <input
                    type="text"
                    placeholder="Seu Nome"
                    value={publicReview.name}
                    onChange={e => setPublicReview({...publicReview, name: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 bg-offwhite border border-chocolate-100 rounded-lg focus:ring-2 focus:ring-gold-400 focus:outline-none text-chocolate-900"
                    required
                  />
                </div>
                
                <div className="flex items-center gap-2 bg-offwhite border border-chocolate-100 rounded-lg px-4 py-3">
                  <span className="text-chocolate-600 text-sm font-medium">Nota:</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setPublicReview({...publicReview, rating: star})}
                        className="focus:outline-none transition-transform hover:scale-110"
                      >
                        <Star 
                          className={`w-5 h-5 ${star <= publicReview.rating ? 'fill-gold-500 text-gold-500' : 'text-gray-300'}`} 
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <textarea
                placeholder="Conte como foi sua experiência..."
                value={publicReview.text}
                onChange={e => setPublicReview({...publicReview, text: e.target.value})}
                className="w-full p-4 bg-offwhite border border-chocolate-100 rounded-lg focus:ring-2 focus:ring-gold-400 focus:outline-none text-chocolate-900 h-20 resize-none"
                required
              />

              <Button className="w-full justify-center gap-2 shadow-lg h-10" variant="primary">
                Enviar Depoimento
              </Button>
            </form>
          </div>
        )}

        {/* Lista de Depoimentos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((testimonial) => (
            <div 
              key={testimonial.id}
              data-id={testimonial.id} // Requisito: Atributo data-id no Card
              className="bg-white/90 backdrop-blur-md p-8 rounded-2xl relative border border-white/20 hover:border-gold-400 transition-all duration-300 shadow-xl hover:-translate-y-1 group flex flex-col"
            >
              {/* Botão de Excluir (Apenas ADM) */}
              {isAdmin && (
                <button 
                  type="button"
                  data-id={testimonial.id} // Requisito: data-id no botão para o event listener
                  className="btn-delete absolute top-2 right-2 p-2 bg-red-600 text-white rounded-full hover:bg-red-700 shadow-lg transition-colors z-[100] flex items-center justify-center cursor-pointer hover:scale-110 transform active:scale-95"
                  title="Excluir depoimento"
                >
                  <Trash2 className="w-4 h-4 pointer-events-none" />
                </button>
              )}

              <Quote className="w-10 h-10 text-gold-400/20 absolute top-6 left-6" />
              
              {/* Estrelas */}
              <div className="flex text-gold-500 mb-6 justify-center mt-2 relative z-10">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${i < testimonial.rating ? 'fill-current' : 'text-gray-300'} drop-shadow-sm`} 
                  />
                ))}
              </div>

              {/* Texto */}
              <p className="text-chocolate-900 text-center italic mb-8 leading-relaxed font-medium relative z-10 flex-grow">
                "{testimonial.text}"
              </p>

              {/* Autor */}
              <div className="text-center relative z-10 border-t border-gold-200/50 pt-4">
                <span className="font-serif font-bold text-chocolate-800 uppercase tracking-wider text-sm">
                  {testimonial.name}
                </span>
                {testimonial.date && (
                   <p className="text-xs text-chocolate-400 mt-1">{testimonial.date}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Rodapé da Seção (Acesso ADM) */}
        <div className="mt-16 flex justify-center">
          {isAdmin ? (
            <button 
              onClick={handleLogout}
              className="text-white/40 hover:text-white text-xs flex items-center justify-center gap-2 border border-white/20 px-4 py-2 rounded-full hover:bg-white/10 transition-all"
            >
              <Unlock className="w-3 h-3" /> Sair do Modo ADM
            </button>
          ) : (
            <button 
              onClick={() => setShowAdminLogin(true)}
              className="text-white/20 hover:text-white/60 text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-1"
            >
              <Lock className="w-3 h-3" /> ADM
            </button>
          )}
        </div>
      </div>

      {/* --- MODAL LOGIN ADM --- */}
      {showAdminLogin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in p-4">
          <div className="bg-white rounded-xl p-8 max-w-sm w-full shadow-2xl relative border-2 border-gold-400">
            <button 
              onClick={() => { setShowAdminLogin(false); setLoginError(false); }}
              className="absolute top-2 right-2 text-gray-400 hover:text-chocolate-900 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="text-center mb-6">
              <div className="bg-chocolate-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <Lock className="w-6 h-6 text-chocolate-800" />
              </div>
              <h3 className="text-xl font-serif font-bold text-chocolate-900">Acesso Restrito</h3>
              <p className="text-sm text-gray-500">Área exclusiva para administração.</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <input
                  type="password"
                  placeholder="Senha"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className={`w-full p-3 border rounded-lg focus:outline-none text-center tracking-widest text-lg ${loginError ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-gold-500'}`}
                  autoFocus
                />
                {loginError && <p className="text-red-500 text-xs mt-2 text-center font-bold">Senha incorreta.</p>}
              </div>
              
              <Button 
                onClick={handleLogin}
                className="w-full justify-center bg-chocolate-800 text-white hover:bg-chocolate-900 h-12"
              >
                Entrar
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* --- MODAL ADICIONAR MANUALMENTE (ADM) --- */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in p-4">
          <div className="bg-white rounded-xl p-8 max-w-lg w-full shadow-2xl relative border-t-4 border-gold-500">
            <button 
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-chocolate-900 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            
            <h3 className="text-2xl font-serif font-bold text-chocolate-900 mb-6 flex items-center gap-2">
              <Plus className="w-6 h-6 text-gold-500" /> Adicionar Depoimento
            </h3>
            
            <form onSubmit={handleManualAdd} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-chocolate-600 uppercase mb-1">Nome do Cliente</label>
                  <input
                    type="text"
                    value={manualReview.name}
                    onChange={e => setManualReview({...manualReview, name: e.target.value})}
                    className="w-full p-3 bg-offwhite border border-gray-200 rounded-lg focus:border-gold-500 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-chocolate-600 uppercase mb-1">Data (Opcional)</label>
                  <div className="relative">
                    <Calendar className="absolute top-3 left-3 w-4 h-4 text-gray-400" />
                    <input
                      type="date"
                      value={manualReview.date}
                      onChange={e => setManualReview({...manualReview, date: e.target.value})}
                      className="w-full pl-10 pr-3 py-3 bg-offwhite border border-gray-200 rounded-lg focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-chocolate-600 uppercase mb-1">Avaliação</label>
                <div className="flex gap-2 p-3 bg-offwhite rounded-lg border border-gray-200">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setManualReview({...manualReview, rating: star})}
                      className="focus:outline-none transition-transform hover:scale-110"
                    >
                      <Star 
                        className={`w-8 h-8 ${star <= manualReview.rating ? 'fill-gold-500 text-gold-500' : 'text-gray-300'}`} 
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-chocolate-600 uppercase mb-1">Depoimento</label>
                <textarea
                  value={manualReview.text}
                  onChange={e => setManualReview({...manualReview, text: e.target.value})}
                  className="w-full p-4 bg-offwhite border border-gray-200 rounded-lg focus:border-gold-500 focus:outline-none h-32 resize-none"
                  required
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-6 py-3 text-chocolate-600 hover:bg-chocolate-50 rounded-lg font-bold transition-colors"
                >
                  Cancelar
                </button>
                <Button className="flex items-center gap-2" variant="primary">
                  <Save className="w-4 h-4" /> Salvar Depoimento
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

    </section>
  );
};

export default Testimonials;