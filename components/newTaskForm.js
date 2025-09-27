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
            className="flex items-center justify-center w-2xl h-2/12 border border-amber-300"
            onSubmit={ handleSubmit }
        >
            <input
                className="border border-black bg-white w-2/4 rounded-default h-2/12 p-2.5 mr-3.5 focus:outline focus:border-green-300 focus:outline-green-600" 
                value={ value }
                onChange={ (e) => setvalue(e.target.value)}          
            />
            <button
                className="font-mono bg-gradient-to-r from-default-color via-default-medium to-default-light p-1  transition delay-75 durantion-150  transform hover:scale-105 trasform active:scale-75 hover:bg-blue-600  hover:shadow-xl shadow-green-950/55 text-white rounded-default"
                type="submit"
            >Add new task</button>
        </form>
    )
}