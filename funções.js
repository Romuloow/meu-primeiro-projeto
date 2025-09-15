import readline from 'readline'
import { Person, Game, PC } from './classes.js'
import { table } from 'console'
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

const date = new Date()


function menu() {
    console.log(date.toLocaleDateString())
    console.log(`
        [1] Criar objeto
        [2] Deletar objeto
        [3] Ver classes
        [4] Sair
        `)
    rl.question('Digite um número: ', (answer) => {
        let number = Number.parseInt(answer, 10)
        if (!isNaN(number)) {
            switch(number){
                case 1:{
                    selectingClass()
                    break;
                }
                case 2:{
                    menuDelete()
                    break
                }
                case 3:{
                    menuSeeClass()
                    break;
                }
                case 4:{
                    rl.close()
                    break;
                }
                default:{
                    console.log('Caractere inválido! Tente novamente: ')
                    menu()
                    break;
                }
            }
        } else {
            console.log("Caractere Inválido! Tente novamente: ")
            menu()
        }
    })
}

function selectingClass() {
    console.log(`
        Para qual classe você quer criar um objeto?
        [1] Pessoa
        [2] Jogo
        [3] PC
        [4] Voltar
        `)
        rl.question('Digite um número: ', (answer) => {
            let number = parseInt(answer, 10)
            if (!isNaN(number)) {
                switch(number){
                    case 1:{
                        createObject(Person, ['Qual o nome dessa pessoa? ',
                           'Qual a idade dessa pessoa? ',
                           'Qual a comida favorita dessa pessoa? ' 
                        ],
                        ['string', 'number', 'string'],
                        'Pessoa criada com sucesso!'
                    )
                        break;
                    }
                    case 2:{
                        createObject(Game, ['Qual é o nome do jogo? ',
                            'Qual o tipo desse jogo? ',
                            'Para qual plataforma é esse jogo? '
                        ], 
                    ['string', 'string', 'string'],
                'Jogo criado com sucesso!')
                        break;
                    }
                    case 3:{
                        createObject(PC, ['Qual o processador desse pc? ',
                            'Qual a placa de vídeo desse pc? ',
                            'Quantos de RAM tem esse pc? (em gb) '
                        ],
                    ['string', 'string', 'number'], 
                'PC criado com sucesso!')
                        break;
                    }
                    case 4:{
                        menu()
                        break;
                    }
                    default:{
                        console.log('Caractere inválido! Tente novamente: ')
                        selectingClass()
                    }
                }
            } else{
                console.log("Caractere inválido. Tente novamente:")
                selectingClass()
            }
        })
}


function seeClass(classArray, table){
    if (classArray.length >= 1) {
        table
        return menu()
    } else {
    console.log('Você não tem nenhum objeto cadastrado!')
    return menu()
}

}

function tableClass (classArray, properties, err) {
    if (classArray.length >= 1) {
        for(let i = 0; i < classArray.length; i++) {
            let item = classArray[i]
            console.log('-------------------------------------')
            console.log(`ID: ${i + 1}`)
            for(const props of properties) {
                console.log(props[0], item[props[1]], props[2])
            }
        }
    } else {
        console.log(err)
    }
}
function personTable(){
    for(let i = 0; i < Person.people.length; i++) {
        console.log(`ID: ${i + 1} ----------------------------------------------
            NOME: ${Person.people[i].name}
            IDADE: ${Person.people[i].age}
            COMIDA FAVORITA: ${Person.people[i].favFood}` )
}}

function gameTable(){
    for(let i = 0; i < Game.games.length; i++){
        console.log(`ID: ${i + 1} ----------------------------------------------
            TIPO DE JOGO: ${Game.games[i].type}
            PLATAFORMA: ${Game.games[i].plataform}`)
    }
}

function pcTable() {
    for(let i = 0; i < PC.pcs.length; i++){
        console.log(`ID: ${i + 1}
            PROCESSADOR: ${PC.pcs[i].cpu}
            PLACA DE VÍDEO: ${PC.pcs[i].gpu}
            RAM: ${PC.pcs[i].ram} GB`)
    }
}


function menuSeeClass(){
    console.log(`
        Qual classe você quer ver?
        [1] Pessoa
        [2] Jogo
        [3] PC
        [4] Voltar
        `)
        rl.question('Digite um número: ', (answer) => {
            answer = parseInt(answer, 10)
            switch(answer){
                case 1:{
                    tableClass(Person.people, 
                        [['NOME:', 'name', ''], 
                        ['IDADE:', 'age', 'ano(s)'], 
                        ['COMIDA FAVORITA:', 'favFood', '']], 
                        'Não há nenhum objeto Pessoa criado!')
                        menuSeeClass()
                        break;
                    }
                    case 2:{
                    tableClass(Game.games, 
                        [['NOME DO JOGO:', 'name', ''], 
                        ['TIPO DE JOGO:', 'type', ''], 
                        ['PLATAFORMA:', 'plataform', '']],
                    'Não há nenhum objeto Jogo criado!')
                    menuSeeClass()
                        break;
                    }
                    case 3:{
                    tableClass(PC.pcs, 
                        [['CPU:', 'cpu', ''], 
                        ['GPU:', 'gpu', ''],
                        ['RAM:', 'ram', 'GBS']], 
                        'Não há nenhum objeto PC criado!')
                    menuSeeClass()
                    break;
                    }
                    case 4:{
                        menu()
                        break;
                    }
                    default:{
                        console.log("Caractere Inválido! Tente novamente: ")
                        menuSeeClass()
                        break;
                    }
                    
                }
        })
}

function menuDelete(){
    console.log(`
        De qual classe você quer deletar um objeto?
        [1] Pessoa
        [2] Jogo
        [3] PC
        [4] Voltar  
        `)
        rl.question('Digite um número: ', (answer) => {
            answer = parseInt(answer, 10)
            switch(answer){
                case 1:{
                    deleteObject(Person.people, 
                    [['NOME:', 'name', ''], 
                    ['IDADE:', 'age', 'ano(s)'], 
                    ['COMIDA FAVORITA:', 'favFood', '']],
                    'Não há nenhum objeto Pessoa criado!')
                    break;
                }
                case 2:{
                    deleteObject(Game.games, 
                        [['NOME DO JOGO:', 'name', ''], 
                        ['TIPO DE JOGO:', 'type', ''], 
                        ['PLATAFORMA:', 'plataform', '']],
                        'Não há nenhum objeto Jogo criado!'
                    )
                    break;
                }
                case 3:{
                    deleteObject(PC.pcs,
                        [['CPU:', 'cpu', ''], 
                        ['GPU:', 'gpu', ''],
                        ['RAM:', 'ram', 'GBS']],
                'Não há nenhum obejto PC criado!')
                    break;
                }
                case 4:{
                    menu()
                    break;
                }
                default:{
                    console.log('Caractere inválido! Tente novamente: ')
                    deleteObject()
                    break;
                }
            }
        })
    }
    
export function startScreen(){
    return menu()
}



function isNotEmpty(something){
    if (typeof something === 'string' && something.trim() !== '') {
        return true
    } else {
        console.log('Nada foi escrito. Tente novamente: ')
    }
}


function createObject(Class, questions, typeAnswer, sucessMessage) {
    let answers = []
    function questioning(i) {
        if (i < questions.length) {
        rl.question(questions[i], (answer) => {
                if (isNotEmpty(answer)) {
                    if (typeAnswer[i] === 'number') {
                        const num = Number(answer)
                        if (!isNaN(num)) {
                            answers.push(num)
                            questioning(i + 1)
                        } else {
                            console.log('[ERRO] Se espera um número!')
                            questioning(i)
                        }
                    } else {
                        answers.push(answer)
                        questioning(i + 1)
                    }
                } else {
                    console.log('[ERRO] Você não digitou nada!')
                    questioning(i)
                }
            })
    } else {
    new Class(...answers)
    console.log(sucessMessage)
    menu()
    }
}

    questioning(0)
}

function deleteObject(classArray, properties, errMessage) {
    if (classArray.length >= 1) {
        tableClass(classArray, properties)
        rl.question('Digite o ID do objeto que você quer deletar: ', (answer) => {
            let number = Number(answer)
            if (number > 0 && number <= classArray.length && !isNaN(number)) {
                classArray.splice(number - 1, 1)
                console.log('OBJETO DELETADO COM SUCESSO!')
                return menu()
            } else {
                console.log('ID INVÁLIDO!')
                return menuDelete()
            }
        })
    } else {
        console.log(errMessage)
        return menuDelete()
    }
}
