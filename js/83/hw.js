
//not exactly what you asked for - will iyh fix

class element {
    constructor(elementType, innerText) {
        this.baseElement = document.createElement(elementType);
        this.baseElement.innerText = innerText;
    }
    addChild(elementName, childInnerText) {
        let newElement = document.createElement(elementName);
        newElement.innerText = childInnerText;
        this.baseElement.appendChild(newElement);
    }
    render() {
        document.body.appendChild(this.baseElement);
    }
}

class H1 extends element {
    constructor(innerText) {
        super('h1', innerText);
    }
    render() {
        console.log('I am a H1');
        super.render();
    }
}

class Div extends element {
    constructor(innerText) {
        super('div', innerText);

    }
    render() {
        console.log('I am a div');

        super.render();
    }
}

const h1a = new H1('extended h1');
h1a.addChild('h3', 'h3 within h1');
h1a.render();
console.log(h1a);

const div1 = new Div('extended div');
div1.addChild('li', 'li within div');
div1.render();
console.log(div1);