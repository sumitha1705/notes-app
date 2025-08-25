const user = {
    Name: 'Sumi',
    imageUrl: 'https://i.imgur.com/yXOvdOSs.jpg', // Removed extra quotes
    imdSize: 200
}

export default function Profile() {
    return (
        <div>
            <center>
            <h1>{user.Name}</h1>
            <img
                className="Avatar"
                src={user.imageUrl} 
                style={{
                    width: user.imdSize,
                    height: user.imdSize
                }}
                alt={user.Name} 
            />
            </center>
        </div>
    );
}
