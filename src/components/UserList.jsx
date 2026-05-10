function  UserList () {
    const users = ["Alice", "Bob", "Charlie", "Fowsia"];

    return (
        <ul>
            {users.map((User, Index) =>(
                <li key={Index}>{User}</li>
            ))}
        </ul>
    );
}
export default UserList;