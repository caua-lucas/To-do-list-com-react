import React, { useState } from 'react' // caso eu queira que algo mude na tela.e´necessario usar o hook
import { v4 as uuid} from 'uuid'
import {Container,ToDoList,Input,Button,ListItem,Trash,Check,TextMensage} from './style.js'


function App() {
  const [list , setList] = useState([{id:uuid(),task:"Nada", finished:true}])  //padrão para chamar pode ser abacate e setAbacate,por exemplo.
  const [inputTask , setInputTask] = useState('')  

  //"Levar o Nico para Passear","Comprar produtos para o ped","Arrumar a casa"
  function inputMudou(event){
    setInputTask(event.target.value)
    
     // setList([{ id: uuid(), task: event.target.value}]) //funciona com um list.push,mas usando o hoock useState(uma ferramenta do react)
  }

  function cliqueiNoBotao(){
    if (inputTask){
      setList([...list,{id:uuid(),task:inputTask,finished:false}]) // usando o spread Operator para adicionar novo item na lista,somente consegue fazer isso desta forma,pois o React é tem Imutabilidade no React.(sintaxe do spread operator ([...list]) )
  }
    }
  

  function finalizarTarefa(id){
  const newList = list.map( item => (
    item.id == id ? {...item, finished:true} : item
  ))
 setList(newList)
}

function deletarTarefa(id){
  const newList = list.filter(item => item.id !== id)
  setList(newList)
}

  return (
    <Container>
    <ToDoList>
      <div>
        <Input onChange={inputMudou} placeholder ="O que tenha para fazer ..."/>
        <Button onClick={cliqueiNoBotao}>Adicionar</Button>
        <ul>
    { 

      list.length > 0 ?  (
      list.map( item =>(
        <ListItem isFinished ={item.finished} key={item.id}> 
        <Check onClick={() => finalizarTarefa(item.id)}/>
        <li >{item.task}</li>
        <Trash onClick={() => deletarTarefa(item.id)} />
        </ListItem>
      )))
      : <TextMensage>Não há itens na lista</TextMensage> // if e else para retornar uma mensagem quando não tiver nada na lista.
      
    }
        </ul>
        
      </div>
     </ToDoList> 
    </Container>
  )
}

export default App
