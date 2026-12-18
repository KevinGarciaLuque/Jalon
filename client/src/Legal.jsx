// Términos de uso y política de privacidad. Si cambias el contenido, sube TERMS_VERSION en server/src/legal.js (y VERSION aquí).
const VERSION = '1.10';
const UPDATED = '18 de diciembre de 2026';
const CONTACT = import.meta.env.VITE_CONTACT_EMAIL; // se define al compilar (variable en Railway)

const Contact = () => (CONTACT ? <a href={`mailto:${CONTACT}`}>{CONTACT}</a> : <i>[correo de soporte: falta definir VITE_CONTACT_EMAIL]</i>);

function Terms() {
  return (
    <>
      <h1>Términos de uso</h1>
      <p className="muted">Versión {VERSION} · Última actualización: {UPDATED}</p>

      <h2>1. Qué es Ktracho GO</h2>
      <p>
        Ktracho GO es una plataforma tecnológica que pone en contacto a pasajeros con conductores independientes. Ktracho GO no presta el servicio de
        transporte, no es dueña de los vehículos y no emplea a los conductores: el viaje es un acuerdo entre el pasajero y el conductor.
      </p>

      <h2>2. Tu cuenta</h2>
      <ul>
        <li>Debes ser mayor de 18 años y dar datos verdaderos.</li>
        <li>Tu cuenta es personal: usa tu propio teléfono y no compartas tu contraseña ni el código que te enviamos por correo o SMS.</li>
        <li>Eres responsable de lo que ocurra con tu cuenta. Si crees que alguien la usa, cambia tu contraseña en la sección Cuenta.</li>
      </ul>

      <h2>3. Conductores</h2>
      <ul>
        <li>Debes tener licencia de conducir vigente y un vehículo en regla según las leyes aplicables.</li>
        <li>Los documentos que subes (foto, licencia y matrícula) deben ser verdaderos y tuyos. Presentar documentos falsos causa el cierre de la cuenta.</li>
        <li>Que aprobemos tu cuenta no es una certificación ni una garantía sobre ti o tu vehículo.</li>
        <li>Eres responsable de cumplir las normas de transporte y tus obligaciones fiscales.</li>
      </ul>

      <h2>4. Viajes y precios</h2>
      <ul>
        <li>El pasajero propone un precio; los conductores pueden aceptarlo o contraofertar. El precio que aceptas es el precio del viaje.</li>
        <li>Por ahora el pago es en efectivo, directamente al conductor al terminar el viaje. Ktracho GO no cobra ni procesa pagos entre usuarios.</li>
        <li>La ruta, la distancia y el tiempo que ves son estimaciones y pueden variar.</li>
        <li>
          <b>Conductores:</b> mientras estés conectado o en un viaje, el personal autorizado de Ktracho GO puede ver tu ubicación en un mapa y tu historial de desempeño (viajes, cancelaciones, calificaciones y reportes) para operar el servicio, dar seguridad y atender reclamos. Cada consulta queda registrada.
        </li>
        <li>
          <b>Conductores:</b> Ktracho GO puede cobrar una comisión por cada viaje, que se descuenta de un saldo que el conductor recarga transfiriendo a la cuenta de
          Ktracho GO y subiendo su comprobante, que el equipo revisa. Con el saldo por debajo del mínimo no se reciben viajes. La comisión vigente y los datos de la cuenta
          se muestran en la aplicación antes de recargar.
        </li>
      </ul>

      <h2>5. Cancelaciones</h2>
      <p>
        Puedes cancelar un viaje antes de que empiece. Una solicitud que ningún conductor toma se cancela sola después de unos minutos. Cancelar de forma
        repetida o abusiva puede llevar a la suspensión de la cuenta.
      </p>

      <h2>6. Conducta</h2>
      <p>No está permitido:</p>
      <ul>
        <li>Acosar, amenazar, discriminar o poner en riesgo a otras personas.</li>
        <li>Falsear tu identidad, tu ubicación o tus documentos, ni usar la cuenta de otra persona.</li>
        <li>Usar los datos de otros usuarios para fines distintos del viaje.</li>
        <li>Intentar alterar, atacar o saturar la aplicación, o realizar actividades ilegales a través de ella.</li>
      </ul>

      <h2>7. Seguridad</h2>
      <ul>
        <li>Antes de subir a un vehículo, comprueba que la placa y el conductor coinciden con los que ves en la app.</li>
        <li>Puedes compartir tu viaje en vivo con una persona de confianza.</li>
        <li>Si activas el <b>PIN de viaje</b> en Mi cuenta (y siempre en los viajes «Solo conductoras»), al subir le dices al conductor un PIN de 4 dígitos: sin él el viaje no se puede iniciar.</li>
        <li>Si durante el viaje el carro se desvía de la ruta o se queda detenido mucho tiempo, te preguntamos «¿Todo bien?». Si pides ayuda o no respondes, avisamos al equipo con la ubicación.</li>
        <li>Los conductores se toman una <b>selfie</b> al conectarse para confirmar que son la persona aprobada.</li>
        <li>Las pasajeras pueden pedir <b>«Solo conductoras»</b>: esos viajes solo los ven conductoras cuyo sexo confirmó el equipo con su licencia.</li>
        <li>
          El botón de emergencia avisa al equipo de Ktracho GO con tu ubicación, pero <b>no sustituye llamar al 911</b>. No garantizamos un tiempo de
          respuesta. Si estás en peligro, llama primero al 911.
        </li>
      </ul>

      <h2>8. Calificaciones</h2>
      <p>Las calificaciones y comentarios deben ser honestos y respetuosos. Podemos retirar contenido ofensivo o falso.</p>

      <h2>9. Suspensión de cuentas</h2>
      <p>Podemos bloquear o cerrar una cuenta que incumpla estos términos, que ponga en riesgo a otros o cuya información no podamos verificar.</p>

      <h2>10. Límites de responsabilidad</h2>
      <p>
        Ktracho GO se ofrece &quot;tal como está&quot; y según su disponibilidad. En la medida que permita la ley, Ktracho GO no responde por la conducta de los
        usuarios, ni por daños, pérdidas o accidentes ocurridos durante un viaje entre pasajero y conductor, ni por interrupciones del servicio.
      </p>

      <h2>11. Cambios</h2>
      <p>
        Podemos actualizar estos términos. Cuando haya cambios importantes lo avisaremos en la aplicación; si sigues usando Ktracho GO después, aceptas la
        versión nueva.
      </p>

      <h2>12. Ley aplicable y contacto</h2>
      <p>Estos términos se rigen por las leyes de la República de Honduras. Para cualquier consulta escríbenos a <Contact />.</p>
    </>
  );
}

function Privacy() {
  return (
    <>
      <h1>Política de privacidad</h1>
      <p className="muted">Versión {VERSION} · Última actualización: {UPDATED}</p>
      <p>Explicamos qué datos usa Ktracho GO, para qué y con quién se comparten. Para cualquier duda escríbenos a <Contact />.</p>

      <h2>1. Qué datos recopilamos</h2>
      <ul>
        <li><b>Cuenta:</b> tu nombre, tu teléfono, tu correo electrónico y tu rol (pasajero o conductor). La contraseña se guarda cifrada; nadie, ni nosotros, puede verla.</li>
        <li><b>Conductores:</b> foto, licencia de conducir, matrícula, vehículo y placa.</li>
        <li><b>Selfie al conectarse (conductores):</b> una foto de tu cara cada cierto tiempo al ponerte disponible, para confirmar que eres tú. La compara el personal con tu foto aprobada (no usamos reconocimiento facial automático). Se guarda cifrada y se borra a los 30 días.</li>
        <li><b>Sexo (opcional):</b> si lo indicas en Mi cuenta, lo usamos solo para la opción «Solo conductoras». A las conductoras se lo confirma el personal con su licencia. No se muestra a otros usuarios, salvo que un viaje sea «Solo conductoras». Puedes quitarlo cuando quieras.</li>
        <li><b>Avisos de seguridad del viaje:</b> si el carro se desvía o se detiene mucho, guardamos el aviso, el lugar y tu respuesta, para atender la emergencia y los reclamos.</li>
        <li>
          <b>Ubicación:</b> el GPS de tu dispositivo. En el pasajero, solo mientras la aplicación está abierta, para buscar conductores cerca y durante el
          viaje. En el conductor, mientras está disponible y durante los viajes.
        </li>
        <li>
          <b>Ubicación del conductor con la pantalla bloqueada (app de Android):</b> cuando un conductor toca «Ponerme disponible», la app sigue enviando su
          ubicación aunque bloquee la pantalla o use otra aplicación (por ejemplo, el navegador GPS), para que siga recibiendo viajes cercanos y el pasajero lo
          vea llegar. Mientras esto ocurre, Android muestra una notificación fija «Ktracho GO · En línea». Se detiene en cuanto el conductor toca
          «Desconectarme». A los pasajeros nunca se les lee la ubicación con la app cerrada.
        </li>
        <li><b>Viajes:</b> origen, destino, ruta, precio, estado y fechas; las calificaciones y comentarios; y las alertas de emergencia que envíes.</li>
        <li>
          <b>Chat del viaje:</b> los mensajes que te escribes con el conductor o el pasajero. Los teléfonos no se comparten entre ustedes: se coordina por el
          chat. Los mensajes se borran automáticamente a los 90 días, y el personal solo los lee si el viaje tiene una emergencia (queda anotado quién los leyó).
        </li>
        <li><b>Ubicación de los conductores:</b> mientras están conectados o en un viaje, el personal autorizado la ve en un mapa en vivo, junto con su desempeño. No se guarda un historial de recorridos fuera del viaje.</li>
        <li><b>Camino de cada viaje:</b> mientras un viaje está en curso (desde que el conductor lo inicia hasta que lo termina) se guarda el camino que sigue el carro, con un punto cada 15 segundos aproximadamente. Sirve para mostrarte el recorrido real en tu historial y en el recibo, y para atender reclamos (por ejemplo, un cobro o una ruta que no corresponde). Lo ven solo el pasajero y el conductor de ese viaje, y el personal autorizado cuando hay un reclamo. Se borra automáticamente a los 90 días.</li>
        <li><b>Horas conectado (conductores):</b> cuándo te pones disponible y cuándo te desconectas, para mostrarte tus horas y tu ganancia por hora, y al personal autorizado tu desempeño. No incluye dónde estabas.</li>
        <li><b>Recargas de saldo (conductores):</b> el monto, el banco, el número de referencia y la foto del comprobante de cada transferencia, y el historial de movimientos de tu saldo. El personal las revisa para acreditarlas; los registros de dinero se conservan con fines contables aunque elimines tu cuenta, pero sin tus datos personales.</li>
        <li><b>Lugares guardados:</b> los destinos que decidas guardar (casa, trabajo…), con su nombre y ubicación. Puedes borrarlos cuando quieras.</li>
        <li>
          <b>Contactos de confianza:</b> el nombre y teléfono de hasta 3 personas que tú agregues. Cuando empieza un viaje les enviamos un SMS con el enlace para
          seguirlo. Solo los agregas tú, y puedes quitarlos en cualquier momento.
        </li>
        <li><b>Reportes:</b> lo que nos cuentes sobre un viaje (un objeto olvidado, un cobro, un problema). Lo ve el personal de Ktracho GO para atenderte.</li>
        <li><b>Notificaciones:</b> si las activas, guardamos un identificador de tu dispositivo para enviártelas (puedes desactivarlas en Cuenta).</li>
        <li><b>Técnicos:</b> tu dirección IP y registros del servidor, para seguridad y para limitar intentos de acceso abusivos.</li>
        <li>
          <b>Reportes de errores:</b> cuando algo falla en la app o en el servidor, guardamos un reporte técnico (el mensaje de error, la pantalla donde
          ocurrió, la versión de la app, el tipo de dispositivo y navegador, y si eras pasajero o conductor) para encontrar y arreglar el problema. Antes de
          guardarlo le quitamos los teléfonos, correos y contraseñas.
        </li>
        <li>Tu sesión se guarda en una cookie segura que solo sirve para mantenerte dentro de tu cuenta (la página no puede leerla). En tu navegador guardamos tu nombre y tus preferencias. No usamos publicidad, ni cookies de publicidad, ni rastreadores de terceros.</li>
      </ul>

      <h2>2. Para qué los usamos</h2>
      <ul>
        <li>Prestar el servicio: encontrar conductores, gestionar viajes y mostrar el mapa.</li>
        <li>Verificar tu correo con un código (y tu teléfono por SMS cuando ese canal esté activo) y revisar a los conductores antes de aprobarlos.</li>
        <li>Seguridad: prevenir fraudes, atender emergencias y resolver reclamos.</li>
        <li>Mejorar la aplicación y cumplir obligaciones legales.</li>
      </ul>

      <h2>3. Con quién se comparten</h2>
      <ul>
        <li>
          <b>Pasajero y conductor del mismo viaje:</b> se ven el nombre, la calificación y la ubicación necesaria para el viaje; el pasajero ve además el
          vehículo y la placa. <b>No se ven el teléfono.</b>
        </li>
        <li>
          <b>Enlace de viaje compartido:</b> quien reciba el enlace ve el nombre de pila del conductor, su vehículo y placa, la ruta y la ubicación en vivo,
          mientras el viaje está activo y hasta una hora después de terminar. Tú decides con quién lo compartes.
        </li>
        <li><b>Administradores de Ktracho GO:</b> pueden ver cuentas, viajes y documentos para operar el servicio, verificar conductores y atender emergencias.</li>
        <li>
          <b>Proveedores que nos ayudan a operar:</b> el alojamiento del servicio (Railway); el envío de correos (nuestro proveedor de correo, que recibe tu correo y el código) y de SMS (Twilio, que recibe tu teléfono y el código);
          los mapas y la búsqueda de direcciones y rutas (OpenStreetMap, Photon y OSRM, que reciben el texto que buscas y coordenadas); las notificaciones de la
          app de Android (Firebase Cloud Messaging, de Google, que recibe el identificador de tu dispositivo y el texto del aviso); y los reportes de errores
          (Sentry, que recibe los reportes técnicos descritos arriba, sin tu nombre, teléfono ni correo). Solo usan los datos para prestarnos ese servicio.
        </li>
        <li>No vendemos tus datos.</li>
      </ul>

      <h2>4. Cuánto tiempo los conservamos</h2>
      <p>
        Mientras tengas cuenta y el tiempo necesario para cumplir obligaciones legales, resolver reclamos y mantener la seguridad. Los documentos de los
        conductores se conservan mientras sean necesarios para su verificación. Los mensajes del chat y el camino de cada viaje se borran a los 90 días; las notificaciones de la campanita y las selfies de los conductores, a los 30 días.
      </p>

      <h2>5. Tus derechos</h2>
      <p>
        Desde la sección <b>Cuenta</b> de la aplicación puedes, cuando quieras:
      </p>
      <ul>
        <li><b>Descargar tus datos:</b> un archivo con tu cuenta, tus viajes (con su camino guardado), tus calificaciones y tus alertas de emergencia.</li>
        <li>
          <b>Eliminar tu cuenta:</b> se borran tu nombre, teléfono, correo, vehículo, documentos y comentarios. Tus viajes se conservan sin direcciones, únicamente
          para estadísticas y para atender reclamos. No se puede eliminar con un viaje en curso.
        </li>
        <li><b>Cambiar tu contraseña</b> y <b>cerrar tu sesión en todos los dispositivos</b>.</li>
      </ul>
      <p>
        Los pasos para eliminar tu cuenta, también si ya no tienes la app, y el detalle de qué se borra y qué se conserva están en{' '}
        <a href="/eliminar-cuenta">Eliminar tu cuenta</a>.
      </p>
      <p>
        Para corregir un dato (por ejemplo, tu teléfono o la placa de tu vehículo) o para cualquier otra solicitud, escríbenos a <Contact />.
      </p>

      <h2>6. Seguridad</h2>
      <p>
        La conexión usa HTTPS y las contraseñas se guardan cifradas de forma que nadie puede leerlas. Los documentos de los conductores se guardan
        cifrados, se les quitan los datos ocultos de las fotos (como la ubicación), y solo los puede ver el personal autorizado; cada vez que se abren queda
        un registro. El personal accede con verificación en dos pasos. Ningún sistema es completamente seguro, por eso te recomendamos no compartir tu
        contraseña ni tus códigos.
      </p>

      <h2>7. Menores de edad</h2>
      <p>Ktracho GO es solo para mayores de 18 años.</p>

      <h2>8. Cambios</h2>
      <p>Si cambiamos esta política de forma importante, te lo avisaremos en la aplicación.</p>
    </>
  );
}

// /eliminar-cuenta: la página que Google Play pide para solicitar la eliminación de la cuenta (también para quien ya no tiene la app).
// Si cambia lo que borra anonymizeUser (server/src/services/accounts.js), actualiza esta lista.
function DeleteAccount() {
  return (
    <>
      <h1>Eliminar tu cuenta de Ktracho GO</h1>
      <p className="muted">Última actualización: {UPDATED}</p>
      <p>
        Puedes eliminar tu cuenta de <b>Ktracho GO</b> (pasajero o conductor) cuando quieras. Al eliminarla se borran tus datos personales y no se puede
        deshacer. Si solo quieres una copia de tus datos, antes puedes descargarlos desde la misma sección.
      </p>

      <h2>Opción 1: desde la aplicación</h2>
      <ol>
        <li>Abre la app de Ktracho GO (o entra a <a href="/">ktrachogo.com</a>) e inicia sesión.</li>
        <li>Toca el menú <b>☰</b> y después <b>Mi perfil</b>.</li>
        <li>Abre la pestaña <b>📄 Mis datos</b>.</li>
        <li>Toca <b>Eliminar mi cuenta</b>.</li>
        <li>Escribe <b>ELIMINAR</b> para confirmar y después tu contraseña.</li>
      </ol>
      <p>La cuenta se elimina en ese momento y se cierra la sesión en todos tus dispositivos. No se puede eliminar con un viaje en curso: termínalo o cancélalo primero.</p>

      <h2>Opción 2: si ya no tienes la app o no puedes entrar</h2>
      <p>
        Escríbenos a <Contact /> con el asunto <b>«Eliminar mi cuenta»</b>, desde el correo con el que te registraste, e indica el número de teléfono de tu
        cuenta. Si nos escribes desde otro correo, te pediremos confirmar que la cuenta es tuya. Eliminamos la cuenta en un plazo máximo de 30 días y te
        avisamos por correo cuando esté hecho.
      </p>

      <h2>Qué se borra</h2>
      <ul>
        <li>Tu nombre, tu teléfono, tu correo y tu contraseña.</li>
        <li>Conductores: el vehículo y su placa, los documentos (foto, licencia y matrícula), las selfies y los comprobantes de recarga.</li>
        <li>Tus lugares guardados, tus contactos de confianza, tus notificaciones y tus llaves de acceso (huella o Face ID).</li>
        <li>Los comentarios de tus calificaciones, el texto de tus mensajes del chat y de tus reportes.</li>
        <li>Las direcciones de origen y destino de tus viajes, su camino guardado y tus horas conectado.</li>
      </ul>

      <h2>Qué se conserva, y por cuánto tiempo</h2>
      <ul>
        <li>
          <b>Los viajes sin datos personales</b> (fecha, precio, estado y estrellas de la calificación, sin direcciones ni nombres): se conservan para estadísticas y para
          atender reclamos de la otra persona del viaje.
        </li>
        <li>
          <b>Los movimientos de dinero de los conductores</b> (recargas, comisiones y saldo, sin comprobantes ni referencias): se conservan como registros contables el
          tiempo que exija la ley.
        </li>
        <li>
          <b>El registro de seguridad</b> de que la cuenta se eliminó (sin tus datos), para prevenir fraudes.
        </li>
        <li>Los mensajes del chat se borran del todo a los 90 días de cada viaje, como el resto.</li>
      </ul>

      <h2>Borrar solo algunos datos, sin eliminar la cuenta</h2>
      <p>
        Desde <b>Mi perfil</b> puedes borrar tus lugares guardados, tus contactos de confianza y tu sexo (si lo indicaste), y desactivar las notificaciones. Para
        borrar cualquier otro dato, escríbenos a <Contact />.
      </p>
      <p>
        Más detalles en la <a href="/privacidad">Política de privacidad</a>.
      </p>
    </>
  );
}

export default function Legal({ doc }) {
  return (
    <div className="legal">
      <a className="back" href="/">← Volver a Ktracho GO</a>
      {doc === 'privacy' ? <Privacy /> : doc === 'delete' ? <DeleteAccount /> : <Terms />}
      <p className="muted small">
        <a href="/terminos">Términos de uso</a> · <a href="/privacidad">Política de privacidad</a> · <a href="/eliminar-cuenta">Eliminar tu cuenta</a>
      </p>
    </div>
  );
}
