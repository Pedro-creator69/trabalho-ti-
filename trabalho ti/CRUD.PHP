<?php
$mysqli = new mysqli('localhost','root','','crud_db');


if(isset($_GET['action']) && $_GET['action']=='read'){
$res = $mysqli->query("SELECT * FROM usuarios");
echo json_encode($res->fetch_all(MYSQLI_ASSOC));
exit;
}


if(isset($_GET['action']) && $_GET['action']=='delete'){
$id = $_GET['id'];
$mysqli->query("DELETE FROM usuarios WHERE id=$id");
exit;
}


$dados = json_decode(file_get_contents('php://input'), true);
$id = $dados['id'];
$nome = $dados['nome'];
$email = $dados['email'];


if($id==''){
$mysqli->query("INSERT INTO usuarios(nome,email) VALUES('$nome','$email')");
} else {
$mysqli->query("UPDATE usuarios SET nome='$nome', email='$email' WHERE id=$id");
}
?>