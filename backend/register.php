<?php

// CORS Headers
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Database Connection
$host = "localhost";
$user = "root";
$password = "";
$database = "university_db";

$conn = new mysqli($host, $user, $password, $database);

if ($conn->connect_error) {
    die(json_encode([
        "message" => "Database connection failed"
    ]));
}

// Read JSON Body
$data = json_decode(file_get_contents("php://input"), true);

$name = $data['oname'] ?? '';
$email = $data['oemail'] ?? '';
$roll_no = $data['oroll_no'] ?? '';
$department = $data['odepartment'] ?? '';

// Insert Data
$sql = "INSERT INTO students(name,email,roll_no,department)
        VALUES('$name','$email','$roll_no','$department')";

if ($conn->query($sql) === TRUE) {
    echo json_encode([
        "message" => "Student registered successfully"
    ]);
} else {
    echo json_encode([
        "message" => "Registration failed"
    ]);
}

$conn->close();

?>