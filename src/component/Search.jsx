import React, { useState } from 'react'
import { Data } from './Data'

const Search = () => {

const[store, setstore] = useState(Data)
const[data, setData] = useState("")

const getData = (e) =>{
    console.log(e.target.value);
    setData(e.target.value)
}

const filterOut = store.filter((curValue) =>{
    return curValue.name.toLowerCase().includes(data) || curValue.brand.toLowerCase().includes(data)
})

  return (
    <div className='container'>
        <input type="text" placeholder='Seach here..' onChange={getData} />
           <div className='type'>
            <h1>Name</h1>
            <h1>Brand</h1>
            <h1>Image</h1>
            
            </div> 
        {
        filterOut.map((cur) =>{
            return(
                <div className="itemList">
                    <p>{cur.name}</p>
                    <p>{cur.brand}</p>
                    <img src={cur.img}/>
                </div>
            )
        })}
    </div>
  )
}

export default Search