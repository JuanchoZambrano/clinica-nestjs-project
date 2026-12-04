1. Guards (JwtAuthGuard / RolesGuard)
 - Ayudan a poder verificar la informacion de los request antes de que lleguen a los controllers, el JwtAuthGuard ayuda a poder verificar el token que se envia en los headers y el Roles Guar es quien valida que ese token tiene los derechos de poder usar un endpoint respecto a su rol.

2. LoggingInterceptor
- Funciona tanto de respuesta como de request, ayuda a que la salida y lectura de los endpoints que se solicitan pueda mostrarse con metricas, en este caso cuando se muestra la fecha, el tipo de endpoint y el tiempo que demoró en llevar a cabo la solicitud http.

3. Validationpipe
- Ayuda a la validacion de los datos recibidos desde el body, trabajando junto con los dto armados para cada modulo, para create y update.

4. CitasController, CitasService
- En el service se lleva a cabo la logica de negocio haciendo las validaciones correspondientes de los datos entrantes y se hace el manejo de excepciones para que llegue al controller todo de manera limpia y se encargue de poder hacer el llamado del metodo http. Tambien ahi se hace la insersion de los guards.

5. PrismaExceptionFilter
- Hace el manejo de cada uno de los posibles errores que puede dar la aplicacion, cada una con un codigo de error, transformandola a una explicacion del porque sucede de manera mas legible.