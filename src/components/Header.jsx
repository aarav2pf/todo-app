export function Header(props) {
    const {todos} = props;
    const todosLength = todos.length;

    const taskOrTasks = todos.length==1? 'task' : 'Tasks';

    return (
        <header>
            <h1 className="text-gradient">You have {todosLength} open {taskOrTasks}</h1>
        </header>
    )
}