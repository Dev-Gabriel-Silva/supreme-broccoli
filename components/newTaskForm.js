'use client'

import { useState } from "react";

export default function NewTaskForm() {
    const [value, setvalue] = useState('')

    function handleSubmit(event) {
        event.preventDefault()
        setvalue('')
    }
    return(
        <form
            className="flex items-center"
            onSubmit={ handleSubmit }
        >
            <input
                className="border border-black  bg-white w-3xs h-12 p-2.5 mr-3.5 rounded-xl focus:outline focus:border-green-300 focus:outline-green-600" 
                value={ value }
                onChange={ (e) => setvalue(e.target.value)}          
            />
            <button
                className=" rounded-xl  font-mono bg-gradient-to-br from-default-color via-default-medium to-default-light p-3  transition delay-75 durantion-150  transform hover:scale-105 trasform active:scale-75 hover:bg-blue-600  hover:shadow-lg shadow-default-light text-white"

                type="submit"
            >Add new task</button>
        </form>
    )
}