import NewTaskForm from "../components/newTaskForm";

export default function Home() {
    return (
        <main 
            id="app"
            className="bg-linear-to-r from-white via-gray-300 to-gray-400  flex items-center justify-center h-dvh w-dvw"
        >
            <NewTaskForm/>
        </main>
    )
}