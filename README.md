# Sewer Monitoring

A distributed system for live monitoring of simulated sewer sensors. Four sensors send readings through a message queue, and the system stores them, checks them for problems and shows them on a dashboard.

This was a university project for the course Software for Distributed Systems at Universidad Loyola in Spain.

![Live dashboard](docs/dashboard.png)

## How it works

1. Four simulated sensors each send flow rate, water level, temperature and pH every 5 seconds.
2. RabbitMQ receives the messages and passes them on through a queue.
3. Node-RED reads the queue, saves each reading in SQLite and checks it for unusual values.
4. The dashboard shows the readings live, with filters for sensor type and location.

An alert appears when the flow rate is above 80, the water level is above 2.5, or the pH is below 6.5 or above 8.0.

![Project diagram](docs/diagram.png)

## Built with

- Node-RED and FlowFuse Dashboard 2
- RabbitMQ (AMQP)
- SQLite
- Docker

## Getting started

You need [Node.js](https://nodejs.org) 20 or newer and [Docker Desktop](https://www.docker.com/products/docker-desktop/).

```bash
git clone https://github.com/jonaona1/sewer-monitoring-system.git
cd sewer-monitoring-system
docker compose up -d
npm install
npm start
```

Give RabbitMQ about 20 seconds to start before running `npm start`. Then open:

- Dashboard: http://localhost:1880/dashboard/page1
- Node-RED editor: http://localhost:1880
- RabbitMQ: http://localhost:15672 (user `guest`, password `guest`, the RabbitMQ defaults for local use)

To stop, press Ctrl+C and run `docker compose down`.

## Project structure

```
flows.json            The Node-RED flow
settings.js           Node-RED settings
docker-compose.yml    Starts RabbitMQ
data/                 Sample readings, and the database once the app runs
docs/                 Diagram and screenshot
```

## Author

Jona Imeri
