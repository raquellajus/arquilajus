<?php

    if(isset($_POST['submit']))
    {
        echo "Solicitação enviada!";
    //     print_r($_POST['nome']);
    //     print_r($_POST['email']);
    //     print_r($_POST['telefone']);
    
    include_once('config.php');
    
    $nome = $_POST['nome'];
    $email = $_POST['email'];
    $telefone = $_POST['telefone'];
    $cidade = $_POST['cidade'];
    $interesse = $_POST['interesse'];
    $lote = $_POST['lote'];
    $endereco = $_POST['endereco'];
    $mensagem = $_POST['mensagem'];

    $result = mysqli_query($conexao, "INSERT INTO usuarios(nome, email, telefone, cidade, interesse, lote, endereco, mensagem) VALUES ('$nome', '$email', '$telefone', '$cidade', '$interesse', '$lote', '$endereco', '$mensagem')");
    
    }


?>