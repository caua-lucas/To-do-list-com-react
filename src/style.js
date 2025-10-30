import styled from 'styled-components'
import { FcEmptyTrash, FcCheckmark  } from "react-icons/fc";

export const Container = styled.div`
    background-color:black;
    width:100vw;
    height: 100vh;
    display:flex;
    justify-content: center;
    align-items: center;
    
`
export const ToDoList = styled.div`
    background: white;
    padding: 30px 20px;
    border-radius:5px ;

    ul{
            padding: 0;
            margin-top: 60px;
        }

`

export const Input = styled.input`
    border:2px solid rgba(209,211,212,0.4);
    border-radius: 5px;
    height: 40px;
    margin-right: 10px;
    width: 340px;

`

export const Button = styled.button`
    background: #8052EC;
    border-radius: 5px;
    color:white;
    font-weight: 900px;
    font-size: 17px;
    line-height: 2px;
    height: 40px;
    border:none;
    width: 130px;
    margin-left: 30px;
    cursor:pointer;
        &:hover{ //para estilizar o button e os outros elementos esta é a estrutura &:''{}
          opacity:0.8;
        }
        &:active{
          opacity:0.2;
        }
`
export const ListItem = styled.div`
  background: ${ props => props.isFinished ? '#E8FF8B' : '#E4E4E4'}; 
  box-shadow: 1px 4px 10px rgba(0,0,0,0.2);
  border-radius: 5px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 30px;
  padding: 0 10px;
  width: 500px;

  li {
    list-style: none;
  }
`

export const Trash =styled(FcEmptyTrash)`
  cursor:pointer;
`

export const Check = styled(FcCheckmark)`
  cursor: pointer;
`

export const TextMensage = styled.h3`
  color: #8052EC;
  display: flex;
  justify-content: center;
  align-items: center;
`