export class Person {
    static people = []
    nameP
    age
    favFood
    constructor(name, age, favFood){
        this.name = name
        this.age = age
        this.favFood = favFood
        Person.people.push(this)
    }
}

export class Game {
    static games = []
    name
    type
    plataform
    constructor(name, type, plataform){
        this.name = name
        this.type = type
        this.plataform = plataform
        Game.games.push(this)
    }
}

export class PC {
    static pcs = []
    cpu
    gpu
    ram
    constructor(cpu, gpu, ram){
        this.cpu = cpu
        this.gpu = gpu
        this.ram = ram
        PC.pcs.push(this)
    }
}

// import {Person, Game, PC} from './classes.js'