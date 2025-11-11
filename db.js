const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Conecta ao banco SQLite (arquivo .db)
const db = new sqlite3.Database(path.join(__dirname, 'farmacia.db'), (err) => {
    if (err) {
        console.error('❌ Erro ao conectar com SQLite:', err.message);
    } else {
        console.log('✅ Conectado ao SQLite com sucesso!');
        criarTabelas();
    }
});

// Função para criar as tabelas
function criarTabelas() {
    // Tabela funcionario
    db.run(`CREATE TABLE IF NOT EXISTS funcionario (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        cpf TEXT UNIQUE NOT NULL,
        salario REAL NOT NULL,
        dataNascimento TEXT NOT NULL
    )`);

    // Tabela produtos
    db.run(`CREATE TABLE IF NOT EXISTS produtos (
        id_produto INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        data_validade TEXT NOT NULL
    )`);

    // Tabela cliente
    db.run(`CREATE TABLE IF NOT EXISTS cliente (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        cpf TEXT UNIQUE NOT NULL,
        telefone TEXT,
        dataNascimento TEXT NOT NULL
    )`);

    // Tabela pedido
    db.run(`CREATE TABLE IF NOT EXISTS pedido (
        idPedido INTEGER PRIMARY KEY AUTOINCREMENT,
        idProduto INTEGER,
        idCliente INTEGER,
        idFuncionario INTEGER,
        formaPagamento TEXT NOT NULL,
        dataPedido TEXT NOT NULL,
        valorTotal REAL NOT NULL,
        FOREIGN KEY (idProduto) REFERENCES produtos (id_produto),
        FOREIGN KEY (idCliente) REFERENCES cliente (id),
        FOREIGN KEY (idFuncionario) REFERENCES funcionario (id)
    )`);

    console.log('✅ Tabelas criadas/verificadas com sucesso!');
}

module.exports = db;