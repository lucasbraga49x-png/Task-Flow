const head = document.querySelector('head')

function linksCSS() {
    const links = ['style.css', 'menu.css', 'main.css', 'card.css']

    links.forEach(link => {
        const linkEscolhido = document.createElement('link')
        linkEscolhido.rel = 'stylesheet'
        linkEscolhido.href = `FrontEnd/css/${link}`
        head.appendChild(linkEscolhido)
        console.log(linkEscolhido)
    });
}

function linksJavaScript() {
    const links = ['menu.js']

    links.forEach(link => {
        const linkEscolhido = document.createElement('script')
        linkEscolhido.src = `FrontEnd/js/${link}`
        head.appendChild(linkEscolhido)
    });
}

linksCSS()
linksJavaScript()

