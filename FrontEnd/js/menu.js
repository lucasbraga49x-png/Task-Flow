const header = document.querySelector('header')

header.innerHTML = `
<div class="Logo">
            <img src="FrontEnd/assets/iconeUser.png" alt="perfil">
            <p>Nome do abençoado</p>
        </div>

        <section>
            <div class="titulo">
                <h4>Navegação</h4>
            </div>
            <nav>
                <ul>
                    <li><a href="index.html"><img src="FrontEnd/assets/dashBoardIcon.png" alt="icon" id="icon"> Dashboard</a></li>
                    <li><a href=""><img src="FrontEnd/assets/calendarioIcon.png" alt="icon" id="icon"> Calendário</a>
                    </li>
                </ul>
            </nav>
        </section>

        <section>
            <div class="titulo">
                <h4>Prioridades</h4>
            </div>
            <nav>
                <ul>
                    <li id="Baixas"><a href=""><img src="FrontEnd/assets/prioridadeBaixa.png" alt="icon" id="icon">
                            Baixa</a></li>
                    <li id="Moderadas"><a href=""><img src="FrontEnd/assets/prioridadeModerada.png" alt="icon"
                                id="icon">Moderada</a></li>
                    <li id="Altas"><a href=""><img src="FrontEnd/assets/prioridadeAlta.png" alt="icon" id="icon">
                            Alta</a></li>
                </ul>
            </nav>
        </section>

`