import React from 'react';

const languages = [
    { id: 1, name: "JavaScript", founder: "Brendan Eich" },
    { id: 2, name: "Python", founder: "Guido van Rossum" },
    { id: 3, name: "Java", founder: "James Gosling" },
    { id: 4, name: "C++", founder: "Bjarne Stroustrup" },
    { id: 5, name: "Ruby", founder: "Yukihiro Matsumoto" }
];

function Product() {
    const handleClick = (lang) => {
        alert(`Name: ${lang.name} Founder: ${lang.founder}`);
    };

    return (
        <div className="container">
            <h1 className="main-title">GeeksForGeeks</h1>
            <h2 className="sub-title">Rendering List using map method</h2>
            
            <div className="list-wrapper">
                {languages.map(lang => (
                    <div 
                        key={lang.id} 
                        className="list-item"
                        onClick={() => handleClick(lang)}
                    >
                        <span className="lang-name">{lang.name}</span>
                        <span className="lang-founder"> - Founder: {lang.founder}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Product;