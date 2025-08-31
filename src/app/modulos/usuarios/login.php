<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept");
header("Content-Type: application/json");

require_once("../conexion.php");
require_once("../modelos/login.php");

$conexion = conectar();
$login = new Login($conexion);

// Leer datos enviados desde Angular
$data = json_decode(file_get_contents("php://input"), true);
$correo = $data['correo'] ?? '';
$password = $data['password'] ?? '';

if ($correo == '' || $password == '') {
    echo json_encode(["success" => false, "mensaje" => "Correo y contraseña son requeridos"]);
    exit;
}

// Llamar al modelo para autenticar
$respuesta = $login->autenticar($correo, $password);
echo json_encode($respuesta);

$conexion->close();
?>
