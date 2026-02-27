function Header() {
    return (
        <div className="header flex flex-col justify-center items-center bg-green-500 p-10">
            <h1 className="text-4xl p-5">ROBOFRIENDS</h1>
            <input type="search" placeholder="search for robots" className="w-50 bg-white text-center border-solid" />
        </div>
    )
}

export default Header;