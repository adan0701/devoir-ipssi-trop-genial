<?php 

$quantite = htmlspecialchars($_POST['quantite'] ?? 0);
$total = htmlspecialchars($_POST['total'] ?? 0);

echo "Quantité : $quantite <br>";
echo "Total : $total <br>";

?>