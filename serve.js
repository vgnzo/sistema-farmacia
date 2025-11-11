const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = 5000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// ==================== ROTAS DO FRONTEND ====================

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/funcionario', (req, res) => {
    res.sendFile(path.join(__dirname, 'funcionario', 'index.html'));
});

app.get('/produtos', (req, res) => {
    res.sendFile(path.join(__dirname, 'produtos', 'index.html'));
});

app.get('/clientes', (req, res) => {
    res.sendFile(path.join(__dirname, 'clientes', 'index.html'));
});

app.get('/pedidos', (req, res) => {
    res.sendFile(path.join(__dirname, 'pedidos', 'index.html'));
});

// ==================== API - FUNCIONÁRIOS ====================

// ==================== API - FUNCIONÁRIOS ====================

// ❌ ANTIGO: /api/funcionarios
// ✅ NOVO: /api/funcionario

app.get('/api/funcionario', (req, res) => {
    console.log('📋 GET /api/funcionario');
    db.query('SELECT * FROM funcionario', (err, results) => {
        if (err) {
            console.error('❌ Erro ao buscar funcionários:', err);
            return res.status(500).json({ erro: err.message });
        }
        console.log(`✅ ${results.length} funcionários encontrados`);
        res.json(results);
    });
});

app.post('/api/funcionario', (req, res) => {
    console.log('➕ POST /api/funcionario:', req.body);
    const { nome, cpf, salario, dataNascimento } = req.body;

    if (!nome || !cpf || !salario || !dataNascimento) {
        return res.status(400).json({ erro: 'Todos os campos são obrigatórios!' });
    }

    const sql = 'INSERT INTO funcionario (nome, cpf, salario, dataNascimento) VALUES (?, ?, ?, ?)';
    db.query(sql, [nome, cpf, salario, dataNascimento], (err, result) => {
        if (err) {
            console.error('❌ Erro ao inserir funcionário:', err);
            return res.status(500).json({ erro: err.message });
        }
        console.log('✅ Funcionário criado, ID:', result.insertId);
        res.json({ 
            id: result.insertId, 
            nome, 
            cpf, 
            salario, 
            dataNascimento 
        });
    });
});

app.put('/api/funcionario/:id', (req, res) => {
    const { id } = req.params;
    const { nome, cpf, salario, dataNascimento } = req.body;

    db.query(
        'UPDATE funcionario SET nome=?, cpf=?, salario=?, dataNascimento=? WHERE id=?',
        [nome, cpf, salario, dataNascimento, id],
        (err, result) => {
            if (err) {
                console.error('❌ Erro ao atualizar funcionário:', err);
                return res.status(500).json({ erro: err.message });
            }
            res.json({ message: 'Funcionário atualizado com sucesso!' });
        }
    );
});

app.delete('/api/funcionario/:id', (req, res) => {
    const { id } = req.params;
    
    console.log(`🗑️ Tentando excluir funcionário ID: ${id}`);
    
    // Primeiro verifica se existem pedidos vinculados
    db.query('SELECT COUNT(*) as total FROM pedido WHERE idFuncionario = ?', [id], (err, results) => {
        if (err) {
            console.error('❌ Erro ao verificar pedidos:', err);
            return res.status(500).json({ erro: err.message });
        }
        
        const totalPedidos = results[0].total;
        console.log(`📊 Pedidos vinculados ao funcionário ${id}: ${totalPedidos}`);
        
        if (totalPedidos > 0) {
            console.log(`❌ Bloqueando exclusão - ${totalPedidos} pedido(s) vinculado(s)`);
            return res.status(400).json({ 
                erro: `Não é possível excluir o funcionário pois existem ${totalPedidos} pedido(s) vinculado(s) a ele. Exclua os pedidos primeiro.`
            });
        }
        
        // Se não há pedidos vinculados, pode excluir
        db.query('DELETE FROM funcionario WHERE id=?', [id], (err, result) => {
            if (err) {
                console.error('❌ Erro ao deletar funcionário:', err);
                return res.status(500).json({ erro: err.message });
            }
            
            if (result.affectedRows === 0) {
                return res.status(404).json({ erro: 'Funcionário não encontrado' });
            }
            
            console.log(`✅ Funcionário ${id} excluído com sucesso`);
            res.json({ message: 'Funcionário removido com sucesso!' });
        });
    });
});
// ==================== API - PRODUTOS ====================

app.get('/api/produtos', (req, res) => {
    console.log('💊 GET /api/produtos');
    db.query('SELECT * FROM produtos', (err, results) => {
        if (err) {
            console.error('❌ Erro ao buscar produtos:', err);
            return res.status(500).json({ erro: err.message });
        }
        console.log(`✅ ${results.length} produtos encontrados`);
        res.json(results);
    });
});

app.post('/api/produtos', (req, res) => {
    console.log('➕ POST /api/produtos:', req.body);
    const { nome, data_validade } = req.body;
    const sql = 'INSERT INTO produtos (nome, data_validade) VALUES (?, ?)';
    db.query(sql, [nome, data_validade], (err, result) => {
        if (err) {
            console.error('❌ Erro ao inserir produto:', err);
            return res.status(500).json({ erro: err.message });
        }
        res.json({ 
            id_produto: result.insertId, 
            nome, 
            data_validade,
            mensagem: 'Produto cadastrado com sucesso!'
        });
    });
});

app.put('/api/produtos/:id', (req, res) => {
    const { id } = req.params;
    const { nome, data_validade } = req.body;
    db.query(
        'UPDATE produtos SET nome = ?, data_validade = ? WHERE id_produto = ?',
        [nome, data_validade, id],
        (err, result) => {
            if (err) return res.status(500).json({ erro: err.message });
            res.json({ message: 'Produto atualizado com sucesso!' });
        }
    );
});

app.delete('/api/produtos/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM produtos WHERE id_produto = ?', [id], (err, result) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.json({ message: 'Produto deletado com sucesso.' });
    });
});

// ==================== API - CLIENTES ====================

app.get('/api/clientes', (req, res) => {
    console.log('👥 GET /api/clientes');
    db.query('SELECT * FROM cliente', (err, results) => {
        if (err) {
            console.error('❌ Erro ao buscar clientes:', err);
            return res.status(500).json({ erro: err.message });
        }
        console.log(`✅ ${results.length} clientes encontrados`);
        res.json(results);
    });
});

app.post('/api/clientes', (req, res) => {
    console.log('➕ POST /api/clientes:', req.body);
    const { nome, cpf, telefone, dataNascimento } = req.body;
    const sql = 'INSERT INTO cliente (nome, cpf, telefone, dataNascimento) VALUES (?, ?, ?, ?)';
    db.query(sql, [nome, cpf, telefone, dataNascimento], (err, result) => {
        if (err) {
            console.error('❌ Erro ao inserir cliente:', err);
            return res.status(500).json({ erro: err.message });
        }
        res.json({ 
            id: result.insertId, 
            nome, 
            cpf, 
            telefone, 
            dataNascimento
        });
    });
});

app.put('/api/clientes/:id', (req, res) => {
    const { id } = req.params;
    const { nome, cpf, telefone, dataNascimento } = req.body;
    db.query(
        'UPDATE cliente SET nome = ?, cpf = ?, telefone = ?, dataNascimento = ? WHERE id = ?',
        [nome, cpf, telefone, dataNascimento, id],
        (err, result) => {
            if (err) return res.status(500).json({ erro: err.message });
            res.json({ message: 'Cliente atualizado com sucesso!' });
        }
    );
});

app.delete('/api/clientes/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM cliente WHERE id = ?', [id], (err, result) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.json({ message: 'Cliente deletado com sucesso.' });
    });
});

// ==================== API - PEDIDOS ====================

app.get('/api/pedidos', (req, res) => {
    console.log('📦 GET /api/pedidos');
    const sql = `
        SELECT p.*, pr.nome as nomeProduto, c.nome as nomeCliente, f.nome as nomeFuncionario
        FROM pedido p
        LEFT JOIN produtos pr ON p.idProduto = pr.id_produto
        LEFT JOIN cliente c ON p.idCliente = c.id
        LEFT JOIN funcionario f ON p.idFuncionario = f.id
    `;
    db.query(sql, (err, results) => {
        if (err) {
            console.error('❌ Erro ao buscar pedidos:', err);
            return res.status(500).json({ erro: err.message });
        }
        console.log(`✅ ${results.length} pedidos encontrados`);
        res.json(results);
    });
});

app.post('/api/pedidos', (req, res) => {
    console.log('➕ POST /api/pedidos:', req.body);
    const { idProduto, idCliente, idFuncionario, formaPagamento, dataPedido, valorTotal } = req.body;
    const sql = 'INSERT INTO pedido (idProduto, idCliente, idFuncionario, formaPagamento, dataPedido, valorTotal) VALUES (?, ?, ?, ?, ?, ?)';
    db.query(sql, [idProduto, idCliente, idFuncionario, formaPagamento, dataPedido, valorTotal], (err, result) => {
        if (err) {
            console.error('❌ Erro ao inserir pedido:', err);
            return res.status(500).json({ erro: err.message });
        }
        res.json({ 
            idPedido: result.insertId, 
            idProduto, 
            idCliente, 
            idFuncionario,
            formaPagamento, 
            dataPedido, 
            valorTotal 
        });
    });
});

app.put('/api/pedidos/:id', (req, res) => {
    const { id } = req.params;
    const { idProduto, idCliente, idFuncionario, formaPagamento, dataPedido, valorTotal } = req.body;
    db.query(
        'UPDATE pedido SET idProduto=?, idCliente=?, idFuncionario=?, formaPagamento=?, dataPedido=?, valorTotal=? WHERE idPedido=?',
        [idProduto, idCliente, idFuncionario, formaPagamento, dataPedido, valorTotal, id],
        (err, result) => {
            if (err) return res.status(500).json({ erro: err.message });
            res.json({ message: 'Pedido atualizado com sucesso!' });
        }
    );
});

app.delete('/api/pedidos/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM pedido WHERE idPedido=?', [id], (err, result) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.json({ message: 'Pedido removido com sucesso!' });
    });
});

// ==================== ROTAS DE DEBUG ====================

app.get('/api/status', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'API está funcionando',
        timestamp: new Date().toISOString()
    });
});

// Middleware para log de requisições
app.use((req, res, next) => {
    console.log(`🔍 [${req.method}] ${req.url}`);
    next();
});

// ==================== INICIAR SERVIDOR ====================

app.listen(PORT, () => {
    console.log(`\n🚀 SERVIDOR rodando em http://localhost:${PORT}`);
    console.log(`📊 ================ MÓDULOS ================`);
    console.log(`👨‍⚕️ Funcionários: http://localhost:${PORT}/funcionario`);
    console.log(`💊 Produtos:     http://localhost:${PORT}/produtos`);
    console.log(`👥 Clientes:     http://localhost:${PORT}/clientes`);
    console.log(`📦 Pedidos:      http://localhost:${PORT}/pedidos`);
    console.log(`🏠 Dashboard:    http://localhost:${PORT}/`);
    console.log(`🔍 API Status:   http://localhost:${PORT}/api/status`);
    console.log(`============================================\n`);
});