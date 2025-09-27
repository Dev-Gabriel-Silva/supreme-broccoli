import NewTaskForm from "../components/newTaskForm";

export default function Home() {
    return (
        <main 
            id="app"

            className="bg-white flex items-center justify-center h-dvh w-dvw"
        >
            <NewTaskForm/>
        </main>
    )
}