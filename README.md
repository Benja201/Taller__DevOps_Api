# taller-api

API REST de tareas (Taller DevOps e Integración Continua). Node.js + Express, empaquetada en Docker.

## Ejecutar local
```
npm install
npm test
npm start
```

## Desplegar con Docker (puertos distintos para coexistir)
```
./ci/build.sh dev  && ./ci/deploy.sh dev    # feature/** -> puerto 3001
./ci/build.sh prod && ./ci/deploy.sh prod   # release/** -> puerto 4001
```

## Jobs de Jenkins (proyecto libre)
| Job | Rama (Branch Specifier) | Argumento |
|---|---|---|
| `taller-api_dev`  | `*/feature/**` | `dev`  |
| `taller-api_prod` | `*/release/**` | `prod` |

Pasos de ejecución, en este orden (reemplace ENV por `dev` o `prod`):
1. **Execute shell:** `./ci/test.sh`
2. **Execute SonarQube scanner** con *Analysis properties*:
   ```
   sonar.projectKey=taller-api_ENV
   sonar.qualitygate.wait=true
   ```
   Si el Quality Gate falla, el scanner termina con error y Jenkins marca el build como fallido (no se despliega).
3. **Execute shell:** `./ci/build.sh ENV`
4. **Execute shell:** `./ci/deploy.sh ENV`

Requisitos en Jenkins: Node.js 20, Docker (con `docker compose`), SonarQube Scanner (Global Tool Configuration) y el servidor SonarQube configurado en *Manage Jenkins → System*.
