Para agregar un botón de “Me gusta” a cada tarjeta, se creó un nuevo componente llamado MeGustaTarjeta.jsx. Dentro de este componente se utilizó el hook useState para guardar la cantidad de “Me gusta”, iniciando el contador en 0.

Al hacer clic en el botón, se ejecuta setLikes(likes + 1), aumentando el contador en una unidad. Luego, el componente <MeGustaTarjeta /> se agregó dentro de Tarjeta.jsx.

Como cada tarjeta crea su propia instancia del componente, cada producto mantiene un contador independiente.