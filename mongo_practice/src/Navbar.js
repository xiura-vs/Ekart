import React from 'react';

function Navbar({ setCurrentView }) {
    return (
        <nav style={styles.nav}>
            <h3 style={styles.brand}>E-Cart</h3>

            <ul style={styles.ul}>
                <button style={styles.button}>Home</button>
                <button style={styles.button}>About</button>

                <button style={styles.button} onClick={() => setCurrentView('login')}>Login</button>
                <button style={styles.button} onClick={() => setCurrentView('signup')}>Sign Up</button>
            </ul>
        </nav>
    );
}


const styles = {
    nav: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 20px',
        height: '60px',
        backgroundColor: '#fff',
        borderBottom: '1px solid #ddd'
    },
    brand: {
        margin: 0,
        fontWeight: '600',
        fontSize: '22px'
    },
    ul: {
        display: 'flex',
        listStyle: 'none',
        gap: '20px',
        margin: 0,
        padding: 0
    },
    button: {
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        fontSize: '16px',
        fontWeight: '500',
        color: '#333'
    }
};

export default Navbar;