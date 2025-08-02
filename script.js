// Portal do Educador - JavaScript Completo
class PortalEducador {
    constructor() {
        this.currentDocument = null;
        this.audioRecorder = null;
        this.audioChunks = [];
        this.init();
    }

    init() {
        console.log('🚀 Portal do Educador - Versão Profissional');
        this.setupLogin();
    }

    setupLogin() {
        const loginForm = document.getElementById('login-form');
        const passwordInput = document.getElementById('password');
        const errorMessage = document.getElementById('login-error');
        const mainContent = document.getElementById('main-content');
        
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (passwordInput.value === 'metas123') {
                // Login bem-sucedido
                errorMessage.textContent = "";
                
                // Correção: Ocultar login e mostrar conteúdo principal
                document.getElementById('login').classList.remove('active');
                mainContent.classList.add('active');
                
                // Carregar conteúdo principal
                this.loadMainContent();
                
                // Inicializar funcionalidades do portal
                this.setupPortal();
            } else {
                // Login falhou
                errorMessage.textContent = "Senha incorreta. Tente novamente.";
                passwordInput.focus();
            }
        });
    }

    loadMainContent() {
        const mainContent = document.getElementById('main-content');
        
        // Criar estrutura do portal
        mainContent.innerHTML = `
            <!-- Home Section -->
            <section id="home" class="section active">
                <div class="container">
                    <header class="header">
                        <h1 class="main-title">Portal do Educador</h1>
                        <p class="subtitle">Relatórios Pedagógicos Automatizados</p>
                        <div class="badge">👩‍🏫 Ferramenta para Profissionais da Educação</div>
                    </header>

                    <!-- Passo a Passo Compacto -->
                    <div class="steps-compact">
                        <h2><i class="fas fa-mobile-alt"></i> Como usar (Rápido e Fácil)</h2>
                        <div class="steps-grid-compact">
                            <div class="step-compact">
                                <div class="step-number">1</div>
                                <div class="step-content">
                                    <h4>Escolha</h4>
                                    <p>Clique no documento</p>
                                </div>
                            </div>
                            <div class="step-compact">
                                <div class="step-number">2</div>
                                <div class="step-content">
                                    <h4>Preencha</h4>
                                    <p>Complete os dados</p>
                                </div>
                            </div>
                            <div class="step-compact">
                                <div class="step-number">3</div>
                                <div class="step-content">
                                    <h4>Grave</h4>
                                    <p>Áudio opcional</p>
                                </div>
                            </div>
                            <div class="step-compact">
                                <div class="step-number">4</div>
                                <div class="step-content">
                                    <h4>Gere</h4>
                                    <p>Clique "Criar"</p>
                                </div>
                            </div>
                            <div class="step-compact">
                                <div class="step-number">5</div>
                                <div class="step-content">
                                    <h4>Aprimore</h4>
                                    <p>Cole no ChatGPT/Google AI</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Document Cards -->
                    <div class="document-cards">
                        <div class="card" onclick="portalEducador.showForm('pad')">
                            <div class="card-icon">📋</div>
                            <div class="card-content">
                                <h3>PAD</h3>
                                <p>Plano de Atendimento Diferenciado</p>
                                <span class="card-tag">Inclusão</span>
                            </div>
                            <div class="card-number">1</div>
                        </div>

                        <div class="card" onclick="portalEducador.showForm('relatorio')">
                            <div class="card-icon">📊</div>
                            <div class="card-content">
                                <h3>Relatório Individual</h3>
                                <p>Desenvolvimento da criança</p>
                                <span class="card-tag">Para Pais</span>
                            </div>
                            <div class="card-number">2</div>
                        </div>

                        <div class="card" onclick="portalEducador.showForm('ata')">
                            <div class="card-icon">📝</div>
                            <div class="card-content">
                                <h3>Ata de Reunião</h3>
                                <p>Registro oficial de reuniões</p>
                                <span class="card-tag">Formal</span>
                            </div>
                            <div class="card-number">3</div>
                        </div>
                    </div>

                    <!-- AI Section -->
                    <div class="ai-section">
                        <h2><i class="fas fa-robot"></i> Aprimore com Inteligência Artificial</h2>
                        <p class="ai-description">Depois de criar seu documento, use estas ferramentas para deixá-lo ainda mais profissional:</p>
                        
                        <div class="ai-buttons">
                            <a href="https://chat.openai.com" target="_blank" class="ai-button chatgpt">
                                <i class="fas fa-comments"></i>
                                <span>Abrir ChatGPT</span>
                            </a>
                            <a href="https://aistudio.google.com" target="_blank" class="ai-button google-ai">
                                <i class="fas fa-brain"></i>
                                <span>Abrir Google AI</span>
                            </a>
                            <button onclick="portalEducador.showAIGuide()" class="ai-button guide">
                                <i class="fas fa-question-circle"></i>
                                <span>Como Usar IA</span>
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <!-- PAD Form -->
            <section id="pad-form" class="section">
                <div class="container">
                    <div class="form-header">
                        <button onclick="portalEducador.showHome()" class="back-button">
                            <i class="fas fa-arrow-left"></i> Voltar
                        </button>
                        <h2><i class="fas fa-clipboard-list"></i> Criar PAD (Plano de Atendimento Diferenciado)</h2>
                        <p>Preencha as informações da criança e suas observações</p>
                    </div>

                    <form class="document-form">
                        <!-- Dados da Criança -->
                        <div class="form-section">
                            <h3><i class="fas fa-child"></i> Dados da Criança</h3>
                            <div class="form-grid">
                                <div class="form-group">
                                    <label for="pad-nome">Nome Completo da Criança *</label>
                                    <input type="text" id="pad-nome" placeholder="Ex: João Silva Santos" required>
                                </div>
                                <div class="form-group">
                                    <label for="pad-idade">Idade *</label>
                                    <input type="text" id="pad-idade" placeholder="Ex: 3 anos e 6 meses" required>
                                </div>
                                <div class="form-group">
                                    <label for="pad-nascimento">Data de Nascimento</label>
                                    <input type="date" id="pad-nascimento">
                                </div>
                                <div class="form-group">
                                    <label for="pad-responsavel">Responsável Legal</label>
                                    <input type="text" id="pad-responsavel" placeholder="Ex: Maria Silva Santos">
                                </div>
                            </div>
                        </div>

                        <!-- Informações do Documento -->
                        <div class="form-section">
                            <h3><i class="fas fa-file-alt"></i> Informações do Documento</h3>
                            <div class="form-grid">
                                <div class="form-group">
                                    <label for="pad-data">Data do Documento *</label>
                                    <input type="date" id="pad-data" required>
                                </div>
                                <div class="form-group">
                                    <label for="pad-periodo">Período de Observação *</label>
                                    <input type="text" id="pad-periodo" placeholder="Ex: Março a Maio de 2025" required>
                                </div>
                                <div class="form-group full-width">
                                    <label for="pad-elaborado">Elaborado por</label>
                                    <input type="text" id="pad-elaborado" placeholder="Seu nome e cargo">
                                </div>
                            </div>
                        </div>

                        <!-- Necessidades Identificadas -->
                        <div class="form-section">
                            <h3><i class="fas fa-exclamation-triangle"></i> Necessidades Identificadas</h3>
                            <div class="form-group">
                                <label for="pad-necessidades">Descreva as necessidades específicas da criança *</label>
                                <textarea id="pad-necessidades" rows="4" placeholder="Ex: Dificuldades de concentração, necessita de estratégias diferenciadas..." required></textarea>
                            </div>
                            <div class="form-group">
                                <label for="pad-diagnostico">Diagnóstico ou Suspeita (se houver)</label>
                                <input type="text" id="pad-diagnostico" placeholder="Ex: TEA, TDAH, Deficiência Intelectual, etc.">
                            </div>
                        </div>

                        <!-- Estratégias e Objetivos -->
                        <div class="form-section">
                            <h3><i class="fas fa-target"></i> Estratégias e Objetivos</h3>
                            <div class="form-group">
                                <label for="pad-objetivos">Objetivos do Plano</label>
                                <textarea id="pad-objetivos" rows="4" placeholder="Ex: Desenvolver habilidades de concentração, promover integração social..."></textarea>
                            </div>
                            <div class="form-group">
                                <label for="pad-estrategias">Estratégias Propostas</label>
                                <textarea id="pad-estrategias" rows="4" placeholder="Ex: Atividades de curta duração, estímulos visuais e táteis..."></textarea>
                            </div>
                        </div>

                        <!-- Observações Adicionais -->
                        <div class="form-section">
                            <h3><i class="fas fa-sticky-note"></i> Observações Adicionais</h3>
                            <div class="form-group">
                                <label for="pad-observacoes">Observações Gerais</label>
                                <textarea id="pad-observacoes" rows="3" placeholder="Informações complementares, progressos observados..."></textarea>
                            </div>
                        </div>

                        <!-- Seção de Áudio (Opcional) -->
                        <div class="form-section audio-section">
                            <h3><i class="fas fa-microphone"></i> Gravação de Áudio (Opcional)</h3>
                            <p class="audio-description">Grave suas observações faladas para complementar o documento:</p>
                            
                            <div class="audio-controls">
                                <button type="button" id="pad-record-btn" class="audio-btn record">
                                    <i class="fas fa-microphone"></i>
                                    <span>Gravar Observações</span>
                                </button>
                                <button type="button" id="pad-stop-btn" class="audio-btn stop" style="display: none;">
                                    <i class="fas fa-stop"></i>
                                    <span>Parar Gravação</span>
                                </button>
                                <button type="button" id="pad-play-btn" class="audio-btn play" style="display: none;">
                                    <i class="fas fa-play"></i>
                                    <span>Reproduzir</span>
                                </button>
                                <button type="button" id="pad-download-audio-btn" class="audio-btn download" style="display: none;">
                                    <i class="fas fa-download"></i>
                                    <span>Baixar Áudio</span>
                                </button>
                            </div>
                            
                            <div id="pad-audio-status" class="audio-status"></div>
                            <audio id="pad-audio-player" style="display: none;"></audio>
                        </div>

                        <!-- Botões de Ação -->
                        <div class="form-actions">
                            <button type="button" onclick="portalEducador.saveDraft('pad')" class="btn-secondary">
                                <i class="fas fa-save"></i> Salvar Rascunho (TXT)
                            </button>
                            <button type="button" onclick="portalEducador.createDocument('pad')" class="btn-primary">
                                <i class="fas fa-magic"></i> Criar Documento PAD
                            </button>
                        </div>
                    </form>
                </div>
            </section>

            <!-- Relatório Form -->
            <section id="relatorio-form" class="section">
                <div class="container">
                    <div class="form-header">
                        <button onclick="portalEducador.showHome()" class="back-button">
                            <i class="fas fa-arrow-left"></i> Voltar
                        </button>
                        <h2><i class="fas fa-chart-line"></i> Criar Relatório Individual</h2>
                        <p>Documente o desenvolvimento da criança para os pais</p>
                    </div>

                    <form class="document-form">
                        <!-- Dados da Criança -->
                        <div class="form-section">
                            <h3><i class="fas fa-child"></i> Dados da Criança</h3>
                            <div class="form-grid">
                                <div class="form-group">
                                    <label for="relatorio-nome">Nome Completo da Criança *</label>
                                    <input type="text" id="relatorio-nome" placeholder="Ex: Ana Paula Santos" required>
                                </div>
                                <div class="form-group">
                                    <label for="relatorio-idade">Idade *</label>
                                    <input type="text" id="relatorio-idade" placeholder="Ex: 4 anos e 8 meses" required>
                                </div>
                                <div class="form-group">
                                    <label for="relatorio-turma">Turma</label>
                                    <input type="text" id="relatorio-turma" placeholder="Ex: Maternal II">
                                </div>
                                <div class="form-group">
                                    <label for="relatorio-periodo">Período do Relatório *</label>
                                    <input type="text" id="relatorio-periodo" placeholder="Ex: 1º Semestre de 2025" required>
                                </div>
                            </div>
                        </div>

                        <!-- Desenvolvimento -->
                        <div class="form-section">
                            <h3><i class="fas fa-brain"></i> Áreas de Desenvolvimento</h3>
                            <div class="form-group">
                                <label for="relatorio-cognitivo">Desenvolvimento Cognitivo</label>
                                <textarea id="relatorio-cognitivo" rows="3" placeholder="Aprendizagem, raciocínio, memória, atenção..."></textarea>
                            </div>
                            <div class="form-group">
                                <label for="relatorio-motor">Desenvolvimento Motor</label>
                                <textarea id="relatorio-motor" rows="3" placeholder="Coordenação motora, equilíbrio, habilidades físicas..."></textarea>
                            </div>
                            <div class="form-group">
                                <label for="relatorio-social">Desenvolvimento Social e Emocional</label>
                                <textarea id="relatorio-social" rows="3" placeholder="Interação social, expressão de sentimentos, autonomia..."></textarea>
                            </div>
                        </div>

                        <!-- Observações Gerais -->
                        <div class="form-section">
                            <h3><i class="fas fa-eye"></i> Observações Gerais</h3>
                            <div class="form-group">
                                <label for="relatorio-observacoes">Observações sobre o desenvolvimento *</label>
                                <textarea id="relatorio-observacoes" rows="5" placeholder="Descreva o progresso geral da criança..." required></textarea>
                            </div>
                        </div>

                        <!-- Seção de Áudio (Opcional) -->
                        <div class="form-section audio-section">
                            <h3><i class="fas fa-microphone"></i> Gravação de Áudio (Opcional)</h3>
                            <p class="audio-description">Grave suas observações faladas para complementar o relatório:</p>
                            
                            <div class="audio-controls">
                                <button type="button" id="relatorio-record-btn" class="audio-btn record">
                                    <i class="fas fa-microphone"></i>
                                    <span>Gravar Observações</span>
                                </button>
                                <button type="button" id="relatorio-stop-btn" class="audio-btn stop" style="display: none;">
                                    <i class="fas fa-stop"></i>
                                    <span>Parar Gravação</span>
                                </button>
                                <button type="button" id="relatorio-play-btn" class="audio-btn play" style="display: none;">
                                    <i class="fas fa-play"></i>
                                    <span>Reproduzir</span>
                                </button>
                                <button type="button" id="relatorio-download-audio-btn" class="audio-btn download" style="display: none;">
                                    <i class="fas fa-download"></i>
                                    <span>Baixar Áudio</span>
                                </button>
                            </div>
                            
                            <div id="relatorio-audio-status" class="audio-status"></div>
                            <audio id="relatorio-audio-player" style="display: none;"></audio>
                        </div>

                        <!-- Botões de Ação -->
                        <div class="form-actions">
                            <button type="button" onclick="portalEducador.saveDraft('relatorio')" class="btn-secondary">
                                <i class="fas fa-save"></i> Salvar Rascunho (TXT)
                            </button>
                            <button type="button" onclick="portalEducador.createDocument('relatorio')" class="btn-primary">
                                <i class="fas fa-magic"></i> Criar Relatório Individual
                            </button>
                        </div>
                    </form>
                </div>
            </section>

            <!-- Ata Form -->
            <section id="ata-form" class="section">
                <div class="container">
                    <div class="form-header">
                        <button onclick="portalEducador.showHome()" class="back-button">
                            <i class="fas fa-arrow-left"></i> Voltar
                        </button>
                        <h2><i class="fas fa-file-signature"></i> Criar Ata de Reunião</h2>
                        <p>Registre formalmente reuniões pedagógicas e administrativas</p>
                    </div>

                    <form class="document-form">
                        <!-- Dados da Reunião -->
                        <div class="form-section">
                            <h3><i class="fas fa-calendar-alt"></i> Dados da Reunião</h3>
                            <div class="form-grid">
                                <div class="form-group">
                                    <label for="ata-data">Data da Reunião *</label>
                                    <input type="date" id="ata-data" required>
                                </div>
                                <div class="form-group">
                                    <label for="ata-horario">Horário</label>
                                    <input type="text" id="ata-horario" placeholder="Ex: 14h00 às 16h00">
                                </div>
                                <div class="form-group">
                                    <label for="ata-local">Local</label>
                                    <input type="text" id="ata-local" placeholder="Ex: Sala de Reuniões">
                                </div>
                                <div class="form-group">
                                    <label for="ata-tipo">Tipo de Reunião *</label>
                                    <select id="ata-tipo" required>
                                        <option value="">Selecione o tipo</option>
                                        <option value="Pedagógica">Reunião Pedagógica</option>
                                        <option value="Administrativa">Reunião Administrativa</option>
                                        <option value="Pais e Mestres">Reunião de Pais e Mestres</option>
                                        <option value="Conselho">Reunião de Conselho</option>
                                        <option value="Planejamento">Reunião de Planejamento</option>
                                        <option value="Extraordinária">Reunião Extraordinária</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <!-- Participantes -->
                        <div class="form-section">
                            <h3><i class="fas fa-users"></i> Participantes</h3>
                            <div class="form-group">
                                <label for="ata-participantes">Lista de Participantes</label>
                                <textarea id="ata-participantes" rows="4" placeholder="Ex: Coordenador, Professores, Diretor..."></textarea>
                            </div>
                        </div>

                        <!-- Pauta e Desenvolvimento -->
                        <div class="form-section">
                            <h3><i class="fas fa-list"></i> Pauta e Desenvolvimento</h3>
                            <div class="form-group">
                                <label for="ata-pauta">Pauta da Reunião</label>
                                <textarea id="ata-pauta" rows="4" placeholder="1. Abertura&#10;2. Análise do desenvolvimento&#10;3. Planejamento..."></textarea>
                            </div>
                            <div class="form-group">
                                <label for="ata-desenvolvimento">Desenvolvimento da Reunião *</label>
                                <textarea id="ata-desenvolvimento" rows="6" placeholder="Descreva o que foi discutido, decisões tomadas..." required></textarea>
                            </div>
                        </div>

                        <!-- Seção de Áudio (Opcional) -->
                        <div class="form-section audio-section">
                            <h3><i class="fas fa-microphone"></i> Gravação de Áudio (Opcional)</h3>
                            <p class="audio-description">Grave observações sobre a reunião para complementar a ata:</p>
                            
                            <div class="audio-controls">
                                <button type="button" id="ata-record-btn" class="audio-btn record">
                                    <i class="fas fa-microphone"></i>
                                    <span>Gravar Observações</span>
                                </button>
                                <button type="button" id="ata-stop-btn" class="audio-btn stop" style="display: none;">
                                    <i class="fas fa-stop"></i>
                                    <span>Parar Gravação</span>
                                </button>
                                <button type="button" id="ata-play-btn" class="audio-btn play" style="display: none;">
                                    <i class="fas fa-play"></i>
                                    <span>Reproduzir</span>
                                </button>
                                <button type="button" id="ata-download-audio-btn" class="audio-btn download" style="display: none;">
                                    <i class="fas fa-download"></i>
                                    <span>Baixar Áudio</span>
                                </button>
                            </div>
                            
                            <div id="ata-audio-status" class="audio-status"></div>
                            <audio id="ata-audio-player" style="display: none;"></audio>
                        </div>

                        <!-- Botões de Ação -->
                        <div class="form-actions">
                            <button type="button" onclick="portalEducador.saveDraft('ata')" class="btn-secondary">
                                <i class="fas fa-save"></i> Salvar Rascunho (TXT)
                            </button>
                            <button type="button" onclick="portalEducador.createDocument('ata')" class="btn-primary">
                                <i class="fas fa-magic"></i> Criar Ata de Reunião
                            </button>
                        </div>
                    </form>
                </div>
            </section>

            <!-- Result Section -->
            <section id="result" class="section">
                <div class="container">
                    <div class="result-header">
                        <button onclick="portalEducador.showHome()" class="back-button">
                            <i class="fas fa-arrow-left"></i> Voltar ao Início
                        </button>
                        <h2><i class="fas fa-check-circle"></i> Documento Criado com Sucesso!</h2>
                    </div>

                    <!-- Instruções Claras para IA -->
                    <div class="ai-instructions">
                        <div class="instruction-box important">
                            <h3><i class="fas fa-lightbulb"></i> PRÓXIMO PASSO IMPORTANTE:</h3>
                            <p><strong>Para deixar seu documento ainda mais profissional:</strong></p>
                            <ol>
                                <li><strong>Copie</strong> todo o texto abaixo (botão "Copiar")</li>
                                <li><strong>Abra</strong> o ChatGPT ou Google AI (botões abaixo)</li>
                                <li><strong>Cole</strong> o texto copiado na conversa</li>
                                <li><strong>Aguarde</strong> a IA aprimorar seu documento</li>
                                <li><strong>Copie</strong> o resultado final e use como desejar</li>
                            </ol>
                        </div>
                    </div>

                    <!-- Document Result -->
                    <div class="result-content">
                        <div class="result-actions">
                            <button onclick="portalEducador.copyToClipboard()" class="btn-primary">
                                <i class="fas fa-copy"></i> Copiar Texto Completo
                            </button>
                            <button onclick="portalEducador.downloadAsWord()" class="btn-secondary">
                                <i class="fas fa-file-word"></i> Baixar Word
                            </button>
                            <button onclick="portalEducador.downloadAsPDF()" class="btn-secondary">
                                <i class="fas fa-file-pdf"></i> Baixar PDF
                            </button>
                            <button onclick="portalEducador.downloadAsTXT()" class="btn-secondary">
                                <i class="fas fa-file-alt"></i> Baixar TXT
                            </button>
                        </div>

                        <div class="result-text-container">
                            <textarea id="result-text" readonly></textarea>
                        </div>
                    </div>

                    <!-- AI Enhancement Section -->
                    <div class="ai-enhancement">
                        <h3><i class="fas fa-robot"></i> Aprimore com Inteligência Artificial</h3>
                        <p>Use estas ferramentas para deixar seu documento ainda mais profissional:</p>
                        
                        <div class="ai-buttons">
                            <a href="https://chat.openai.com" target="_blank" class="ai-button chatgpt">
                                <i class="fas fa-comments"></i>
                                <span>Usar ChatGPT</span>
                            </a>
                            <a href="https://aistudio.google.com" target="_blank" class="ai-button google-ai">
                                <i class="fas fa-brain"></i>
                                <span>Usar Google AI</span>
                            </a>
                        </div>
                    </div>

                    <!-- Sharing Options -->
                    <div class="sharing-options">
                        <h3><i class="fas fa-share-alt"></i> Compartilhar Documento</h3>
                        <div class="sharing-buttons">
                            <button onclick="portalEducador.shareOnWhatsApp()" class="share-btn whatsapp">
                                <i class="fab fa-whatsapp"></i>
                                <span>WhatsApp</span>
                            </button>
                            <button onclick="portalEducador.sendEmail()" class="share-btn email">
                                <i class="fas fa-envelope"></i>
                                <span>Email</span>
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <!-- AI Guide Modal -->
            <div id="ai-guide-modal" class="modal">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3><i class="fas fa-graduation-cap"></i> Como Usar Inteligência Artificial</h3>
                        <button onclick="portalEducador.closeAIGuide()" class="close-btn">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="modal-body">
                        <div class="guide-step">
                            <h4><i class="fas fa-copy"></i> Passo 1: Copie seu documento</h4>
                            <p>Após criar o documento, clique em "Copiar Texto Completo"</p>
                        </div>
                        <div class="guide-step">
                            <h4><i class="fas fa-external-link-alt"></i> Passo 2: Abra a IA</h4>
                            <p>Clique em "Usar ChatGPT" ou "Usar Google AI" para abrir em nova aba</p>
                        </div>
                        <div class="guide-step">
                            <h4><i class="fas fa-paste"></i> Passo 3: Cole o texto</h4>
                            <p>Na conversa da IA, cole o texto copiado (Ctrl+V)</p>
                        </div>
                        <div class="guide-step">
                            <h4><i class="fas fa-magic"></i> Passo 4: Aguarde o resultado</h4>
                            <p>A IA vai aprimorar seu documento automaticamente</p>
                        </div>
                        <div class="guide-step">
                            <h4><i class="fas fa-download"></i> Passo 5: Use o resultado</h4>
                            <p>Copie o texto aprimorado e use como desejar</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Loading Overlay -->
            <div id="loading" class="loading-overlay">
                <div class="loading-content">
                    <div class="loading-spinner"></div>
                    <p>Criando seu documento profissional...</p>
                </div>
            </div>
        `;
    }

    setupPortal() {
        this.setupEventListeners();
        this.setupInitialState();
        this.setupAudioRecording();
    }

    setupEventListeners() {
        // Event listeners para navegação
        window.portalEducador = this;
        window.showHome = () => this.showSection('home');
        window.showForm = (type) => this.showSection(`${type}-form`);
        window.createDocument = (type) => this.createDocument(type);
        window.saveDraft = (type) => this.saveDraft(type);
        
        // Event listeners para downloads
        window.downloadAsWord = () => this.downloadAsWord();
        window.downloadAsPDF = () => this.downloadAsPDF();
        window.downloadAsTXT = () => this.downloadAsTXT();
        window.copyToClipboard = () => this.copyToClipboard();
        window.shareOnWhatsApp = () => this.shareOnWhatsApp();
        window.sendEmail = () => this.sendEmail();
        
        // Event listeners para IA
        window.showAIGuide = () => this.showAIGuide();
        window.closeAIGuide = () => this.closeAIGuide();
    }

    setupInitialState() {
        // Configurar data atual em todos os campos de data
        const today = new Date().toISOString().split('T')[0];
        const dateInputs = document.querySelectorAll('input[type="date"]');
        dateInputs.forEach(input => {
            if (!input.value) {
                input.value = today;
            }
        });

        // Mostrar seção inicial
        this.showSection('home');
    }

    setupAudioRecording() {
        // Configurar gravação de áudio para cada formulário
        ['pad', 'relatorio', 'ata'].forEach(type => {
            this.setupAudioForForm(type);
        });
    }

    setupAudioForForm(type) {
        const recordBtn = document.getElementById(`${type}-record-btn`);
        const stopBtn = document.getElementById(`${type}-stop-btn`);
        const playBtn = document.getElementById(`${type}-play-btn`);
        const downloadBtn = document.getElementById(`${type}-download-audio-btn`);
        const statusDiv = document.getElementById(`${type}-audio-status`);
        const audioPlayer = document.getElementById(`${type}-audio-player`);

        if (!recordBtn) return;

        recordBtn.addEventListener('click', () => this.startRecording(type));
        stopBtn.addEventListener('click', () => this.stopRecording(type));
        playBtn.addEventListener('click', () => this.playRecording(type));
        downloadBtn.addEventListener('click', () => this.downloadAudio(type));
    }

    async startRecording(type) {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            this.audioRecorder = new MediaRecorder(stream);
            this.audioChunks = [];

            this.audioRecorder.ondataavailable = (event) => {
                this.audioChunks.push(event.data);
            };

            this.audioRecorder.onstop = () => {
                const audioBlob = new Blob(this.audioChunks, { type: 'audio/wav' });
                const audioUrl = URL.createObjectURL(audioBlob);
                
                const audioPlayer = document.getElementById(`${type}-audio-player`);
                audioPlayer.src = audioUrl;
                audioPlayer.style.display = 'block';
                
                // Mostrar botões de reprodução e download
                document.getElementById(`${type}-play-btn`).style.display = 'inline-block';
                document.getElementById(`${type}-download-audio-btn`).style.display = 'inline-block';
                
                // Armazenar para download
                this[`${type}AudioBlob`] = audioBlob;
                
                this.updateAudioStatus(type, '✅ Gravação concluída! Você pode reproduzir ou baixar o áudio.');
            };

            this.audioRecorder.start();
            
            // Atualizar interface
            document.getElementById(`${type}-record-btn`).style.display = 'none';
            document.getElementById(`${type}-stop-btn`).style.display = 'inline-block';
            
            this.updateAudioStatus(type, '🎤 Gravando... Fale suas observações.');

        } catch (error) {
            console.error('Erro ao iniciar gravação:', error);
            this.updateAudioStatus(type, '❌ Erro ao acessar microfone. Verifique as permissões.');
        }
    }

    stopRecording(type) {
        if (this.audioRecorder && this.audioRecorder.state === 'recording') {
            this.audioRecorder.stop();
            this.audioRecorder.stream.getTracks().forEach(track => track.stop());
            
            // Atualizar interface
            document.getElementById(`${type}-record-btn`).style.display = 'inline-block';
            document.getElementById(`${type}-stop-btn`).style.display = 'none';
        }
    }

    playRecording(type) {
        const audioPlayer = document.getElementById(`${type}-audio-player`);
        if (audioPlayer.src) {
            audioPlayer.play();
            this.updateAudioStatus(type, '▶️ Reproduzindo gravação...');
        }
    }

    downloadAudio(type) {
        const audioBlob = this[`${type}AudioBlob`];
        if (audioBlob) {
            const url = URL.createObjectURL(audioBlob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${type}_audio_${this.formatDateForFile(new Date())}.wav`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            this.updateAudioStatus(type, '✅ Áudio baixado com sucesso!');
        }
    }

    updateAudioStatus(type, message) {
        const statusDiv = document.getElementById(`${type}-audio-status`);
        if (statusDiv) {
            statusDiv.textContent = message;
        }
    }

    showSection(sectionId) {
        // Esconder todas as seções
        const sections = document.querySelectorAll('.section');
        sections.forEach(section => {
            section.classList.remove('active');
        });

        // Mostrar seção solicitada
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
        }

        // Scroll para o topo
        window.scrollTo(0, 0);
    }

    // Função para salvar rascunho em TXT
    saveDraft(type) {
        try {
            const data = this.collectFormData(type);
            const draftText = this.generateDraftText(data, type);
            
            // Download como arquivo TXT
            const blob = new Blob([draftText], { type: 'text/plain;charset=utf-8' });
            const fileName = `rascunho_${type}_${this.formatDateForFile(new Date())}.txt`;
            
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            alert('✅ Rascunho salvo em TXT! Você pode continuar preenchendo depois.');
            console.log('✅ Rascunho salvo com sucesso!');
            
        } catch (error) {
            console.error('Erro ao salvar rascunho:', error);
            alert('Erro ao salvar rascunho. Tente novamente.');
        }
    }

    generateDraftText(data, type) {
        const timestamp = new Date().toLocaleString('pt-BR');
        let draftText = `RASCUNHO - ${type.toUpperCase()}\nSalvo em: ${timestamp}\n\n`;
        
        for (const [key, value] of Object.entries(data)) {
            if (value && value.trim() !== '') {
                const fieldLabel = this.getFieldLabel(key, type);
                draftText += `${fieldLabel}: ${value}\n\n`;
            }
        }
        
        return draftText;
    }

    // FUNÇÃO PRINCIPAL: Criação de documentos com prompt automático
    createDocument(type) {
        console.log(`📝 Criando documento: ${type}`);
        
        try {
            // Mostrar loading
            this.showLoading(true);
            
            // Coletar dados do formulário
            const data = this.collectFormData(type);
            
            // Validar apenas campos essenciais (menos obrigatórios)
            if (!this.validateEssentialFields(data, type)) {
                this.showLoading(false);
                return;
            }
            
            // Gerar documento com prompt automático incorporado
            const documentWithPrompt = this.generateDocumentWithPrompt(data, type);
            
            // Mostrar resultado
            setTimeout(() => {
                this.showResult(documentWithPrompt, type);
                this.showLoading(false);
            }, 1500);
            
        } catch (error) {
            console.error('Erro ao criar documento:', error);
            this.showLoading(false);
            alert('Erro ao criar documento. Tente novamente.');
        }
    }

    collectFormData(type) {
        const data = {};
        
        // Coletar todos os campos do formulário específico
        const form = document.querySelector(`#${type}-form form`);
        if (!form) {
            throw new Error(`Formulário ${type} não encontrado`);
        }
        
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            const fieldName = input.id.replace(`${type}-`, '');
            data[fieldName] = input.value.trim();
        });
        
        return data;
    }

    // Validação mais flexível - apenas campos essenciais
    validateEssentialFields(data, type) {
        const essentialFields = this.getEssentialFields(type);
        
        for (const field of essentialFields) {
            if (!data[field] || data[field].length === 0) {
                const fieldLabel = this.getFieldLabel(field, type);
                alert(`Por favor, preencha o campo essencial: ${fieldLabel}`);
                
                // Focar no campo vazio
                const input = document.getElementById(`${type}-${field}`);
                if (input) {
                    input.focus();
                    input.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                
                return false;
            }
        }
        
        return true;
    }

    // Campos essenciais reduzidos
    getEssentialFields(type) {
        const essentialFields = {
            'pad': ['nome', 'idade', 'necessidades'], // Reduzido
            'relatorio': ['nome', 'idade', 'observacoes'], // Reduzido
            'ata': ['data', 'tipo', 'desenvolvimento'] // Reduzido
        };
        
        return essentialFields[type] || [];
    }

    getFieldLabel(field, type) {
        const labels = {
            'nome': 'Nome da Criança',
            'idade': 'Idade',
            'data': 'Data',
            'periodo': 'Período',
            'elaborado': 'Elaborado por',
            'necessidades': 'Necessidades Identificadas',
            'objetivos': 'Objetivos do Plano',
            'estrategias': 'Estratégias Propostas',
            'observacoes': 'Observações',
            'horario': 'Horário',
            'tipo': 'Tipo de Reunião',
            'participantes': 'Participantes',
            'pauta': 'Pauta da Reunião',
            'desenvolvimento': 'Desenvolvimento da Reunião'
        };
        
        return labels[field] || field;
    }

    // FUNÇÃO PRINCIPAL: Gerar documento com prompt automático incorporado
    generateDocumentWithPrompt(data, type) {
        const documentText = this.generateDocumentText(data, type);
        const prompt = this.getAIPrompt(type);
        
        // Combinar documento + prompt
        const fullText = `${documentText}\n\n${prompt}`;
        
        return fullText;
    }

    generateDocumentText(data, type) {
        switch (type) {
            case 'pad':
                return this.generatePAD(data);
            case 'relatorio':
                return this.generateRelatorio(data);
            case 'ata':
                return this.generateAta(data);
            default:
                throw new Error(`Tipo de documento desconhecido: ${type}`);
        }
    }

    // Prompt automático personalizado para cada tipo de documento
    getAIPrompt(type) {
        const basePrompt = `

===== PROMPT PARA INTELIGÊNCIA ARTIFICIAL =====

Crie um texto completo para este documento, contendo todas as informações aqui apresentadas. O texto deve ser:

✅ FORMAL e PROFISSIONAL
✅ De FÁCIL ENTENDIMENTO
✅ NÃO SUPERFICIAL - deve aprofundar cada item relatado
✅ Com INFORMAÇÕES RELEVANTES e detalhadas
✅ CUIDADO com palavras de cunho pesado ou agressivo
✅ Com PARÁGRAFOS MAIORES e bem elaborados
✅ SEPARADO POR TÓPICOS bem descritos e alinhados com a proposta

`;

        const specificPrompts = {
            'pad': `${basePrompt}
ESPECÍFICO PARA PAD:
- Linguagem técnica pedagógica adequada
- Foco em estratégias de inclusão
- Detalhamento das necessidades especiais
- Objetivos claros e mensuráveis
- Estratégias práticas e aplicáveis`,

            'relatorio': `${basePrompt}
ESPECÍFICO PARA RELATÓRIO:
- Linguagem respeitosa para os pais
- Destaque dos progressos da criança
- Observações construtivas
- Sugestões para casa (se aplicável)
- Tom encorajador e positivo`,

            'ata': `${basePrompt}
ESPECÍFICO PARA ATA:
- Linguagem formal e oficial
- Estrutura clara de reunião
- Decisões e encaminhamentos bem definidos
- Responsabilidades atribuídas
- Formato adequado para arquivo oficial`
        };

        return specificPrompts[type] || basePrompt;
    }

    generatePAD(data) {
        const template = `PLANO DE ATENDIMENTO DIFERENCIADO (PAD)

DADOS DA CRIANÇA
Nome: ${data.nome || 'Não informado'}
Idade: ${data.idade || 'Não informado'}
Data de Nascimento: ${data.nascimento || 'Não informado'}
Responsável Legal: ${data.responsavel || 'Não informado'}

INFORMAÇÕES DO DOCUMENTO
Data de Elaboração: ${this.formatDate(data.data)}
Período de Observação: ${data.periodo || 'Não informado'}
Elaborado por: ${data.elaborado || 'Educador'}

NECESSIDADES IDENTIFICADAS
${data.necessidades || 'A definir'}

${data.diagnostico ? `DIAGNÓSTICO/SUSPEITA
${data.diagnostico}

` : ''}OBJETIVOS DO PLANO
${data.objetivos || 'A definir conforme necessidades identificadas'}

ESTRATÉGIAS PROPOSTAS
${data.estrategias || 'A definir conforme objetivos estabelecidos'}

${data.observacoes ? `OBSERVAÇÕES ADICIONAIS
${data.observacoes}

` : ''}CONSIDERAÇÕES FINAIS
Este Plano de Atendimento Diferenciado foi elaborado com base nas observações realizadas durante o período especificado, visando garantir o desenvolvimento integral da criança e sua inclusão efetiva no ambiente escolar.

Data: ${this.formatDate(data.data)}
Responsável: ${data.elaborado || 'Educador'}`;

        return template;
    }

    generateRelatorio(data) {
        const template = `RELATÓRIO INDIVIDUAL DE DESENVOLVIMENTO

DADOS DA CRIANÇA
Nome: ${data.nome || 'Não informado'}
Idade: ${data.idade || 'Não informado'}
Turma: ${data.turma || 'Não informado'}
Período do Relatório: ${data.periodo || 'Não informado'}

${data.cognitivo ? `DESENVOLVIMENTO COGNITIVO
${data.cognitivo}

` : ''}${data.motor ? `DESENVOLVIMENTO MOTOR
${data.motor}

` : ''}${data.social ? `DESENVOLVIMENTO SOCIAL E EMOCIONAL
${data.social}

` : ''}OBSERVAÇÕES GERAIS
${data.observacoes || 'A criança demonstra desenvolvimento adequado para a faixa etária.'}

CONSIDERAÇÕES FINAIS
Este relatório apresenta o desenvolvimento da criança durante o período observado, destacando os progressos alcançados e as áreas que necessitam de maior atenção. As informações aqui contidas visam contribuir para o acompanhamento contínuo do desenvolvimento integral da criança.

Atenciosamente,
Educador
Data: ${this.formatDate(new Date())}`;

        return template;
    }

    generateAta(data) {
        const template = `ATA DE REUNIÃO ${(data.tipo || 'PEDAGÓGICA').toUpperCase()}

DADOS DA REUNIÃO
Data: ${this.formatDate(data.data)}
Horário: ${data.horario || 'Não informado'}
Local: ${data.local || 'Não informado'}
Tipo: ${data.tipo || 'Reunião Pedagógica'}

PARTICIPANTES
${data.participantes || 'A definir'}

PAUTA
${data.pauta || 'A definir'}

DESENVOLVIMENTO DA REUNIÃO
${data.desenvolvimento || 'A definir'}

ENCERRAMENTO
Nada mais havendo a tratar, a reunião foi encerrada e eu, Educador, lavrei a presente ata que vai assinada por mim e pelos demais participantes.

Data: ${this.formatDate(data.data)}
Responsável: Educador`;

        return template;
    }

    showResult(text, type) {
        // Armazenar documento atual
        this.currentDocument = {
            text: text,
            type: type,
            date: new Date()
        };
        
        // Mostrar texto no resultado
        const resultTextarea = document.getElementById('result-text');
        if (resultTextarea) {
            resultTextarea.value = text;
        }
        
        // Mostrar seção de resultado
        this.showSection('result');
        
        console.log('✅ Documento criado com sucesso!');
    }

    // Downloads melhorados
    downloadAsWord() {
        if (!this.currentDocument) {
            alert('Nenhum documento foi criado ainda.');
            return;
        }

        try {
            const doc = new docx.Document({
                sections: [{
                    properties: {},
                    children: this.currentDocument.text.split('\n').map(line => 
                        new docx.Paragraph({
                            children: [new docx.TextRun(line)]
                        })
                    )
                }]
            });

            docx.Packer.toBlob(doc).then(blob => {
                const fileName = `${this.currentDocument.type}_${this.formatDateForFile(this.currentDocument.date)}.docx`;
                saveAs(blob, fileName);
                console.log('✅ Download Word realizado com sucesso!');
            }).catch(error => {
                console.error('Erro no download Word:', error);
                this.fallbackDownload('word');
            });

        } catch (error) {
            console.error('Erro ao criar documento Word:', error);
            this.fallbackDownload('word');
        }
    }

    downloadAsPDF() {
        if (!this.currentDocument) {
            alert('Nenhum documento foi criado ainda.');
            return;
        }

        try {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            
            doc.setFont('helvetica');
            doc.setFontSize(12);
            
            const lines = doc.splitTextToSize(this.currentDocument.text, 180);
            doc.text(lines, 15, 20);
            
            const fileName = `${this.currentDocument.type}_${this.formatDateForFile(this.currentDocument.date)}.pdf`;
            doc.save(fileName);
            
            console.log('✅ Download PDF realizado com sucesso!');

        } catch (error) {
            console.error('Erro ao criar PDF:', error);
            this.fallbackDownload('pdf');
        }
    }

    // NOVO: Download em TXT
    downloadAsTXT() {
        if (!this.currentDocument) {
            alert('Nenhum documento foi criado ainda.');
            return;
        }

        try {
            const blob = new Blob([this.currentDocument.text], { type: 'text/plain;charset=utf-8' });
            const fileName = `${this.currentDocument.type}_${this.formatDateForFile(this.currentDocument.date)}.txt`;
            
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            console.log('✅ Download TXT realizado com sucesso!');

        } catch (error) {
            console.error('Erro ao criar TXT:', error);
            alert('Erro ao baixar arquivo TXT. Tente novamente.');
        }
    }

    fallbackDownload(type) {
        const text = this.currentDocument.text;
        const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
        const fileName = `${this.currentDocument.type}_${this.formatDateForFile(this.currentDocument.date)}.txt`;
        
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        alert(`Download realizado como arquivo de texto (.txt). Para ${type.toUpperCase()}, use um conversor online.`);
    }

    copyToClipboard() {
        if (!this.currentDocument) {
            alert('Nenhum documento foi criado ainda.');
            return;
        }

        try {
            navigator.clipboard.writeText(this.currentDocument.text).then(() => {
                alert('✅ Texto copiado! Agora cole no ChatGPT ou Google AI para aprimorar.');
                console.log('✅ Texto copiado com sucesso!');
            }).catch(error => {
                const textarea = document.getElementById('result-text');
                if (textarea) {
                    textarea.select();
                    document.execCommand('copy');
                    alert('✅ Texto copiado! Agora cole no ChatGPT ou Google AI para aprimorar.');
                }
            });
        } catch (error) {
            console.error('Erro ao copiar texto:', error);
            alert('Erro ao copiar texto. Tente selecionar e copiar manualmente.');
        }
    }

    shareOnWhatsApp() {
        if (!this.currentDocument) {
            alert('Nenhum documento foi criado ainda.');
            return;
        }

        const message = `📋 Documento criado no Portal do Educador\n\n${this.currentDocument.text}`;
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://api.whatsapp.com/send?text=${encodedMessage}`;
        
        window.open(whatsappUrl, '_blank');
        console.log('✅ Compartilhamento WhatsApp iniciado!');
    }

    sendEmail() {
        if (!this.currentDocument) {
            alert('Nenhum documento foi criado ainda.');
            return;
        }

        const subject = `Documento ${this.currentDocument.type.toUpperCase()} - ${this.formatDate(this.currentDocument.date)}`;
        const body = `Segue o documento criado no Portal do Educador:\n\n${this.currentDocument.text}\n\nAtenciosamente,\nPortal do Educador`;
        
        const mailtoUrl = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        
        window.location.href = mailtoUrl;
        console.log('✅ Email preparado e enviado!');
    }

    showAIGuide() {
        const modal = document.getElementById('ai-guide-modal');
        if (modal) {
            modal.style.display = 'flex';
        }
    }

    closeAIGuide() {
        const modal = document.getElementById('ai-guide-modal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    showLoading(show) {
        const loading = document.getElementById('loading');
        if (loading) {
            loading.style.display = show ? 'flex' : 'none';
        }
    }

    formatDate(dateString) {
        if (!dateString) return '';
        
        const date = new Date(dateString);
        return date.toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    }

    formatDateForFile(date) {
        return date.toISOString().split('T')[0];
    }
}

// Inicializar aplicação quando DOM estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    window.portalEducador = new PortalEducador();
    console.log('🎉 Portal do Educador carregado com sucesso!');
});