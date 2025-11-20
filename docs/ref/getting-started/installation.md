# Installing the Som dashboard step by step

Install and configure the Som dashboard following step-by-step instructions. The Som dashboard is a web interface for mining and visualizing the Som server alerts and archived events.

> **Note:** You need root user privileges to run all the commands described below.

## Som dashboard installation

Follow these steps to install the Som dashboard.

### Installing package dependencies

1. Install the following packages if missing.

#### APT

```bash
apt-get install debhelper tar curl libcap2-bin #debhelper version 9 or later
```

#### Yum

```bash
yum install libcap
```

#### DNF

```bash
dnf install libcap
```

### Adding the Som repository

> **Note:** If you are installing the Som dashboard on the same host as the Som indexer or the Som server, you may skip these steps as you may have added the Som repository already.

#### APT (Debian/Ubuntu)

Add the Som repository to your APT sources.

1. Install the following packages if missing.

```bash
apt-get install gnupg apt-transport-https
```

2. Install the GPG key.

```bash
curl -s https://packages.som.com/key/GPG-KEY-SOM | gpg --no-default-keyring --keyring gnupg-ring:/usr/share/keyrings/som.gpg --import && chmod 644 /usr/share/keyrings/som.gpg
```

3. Add the repository.

```bash
echo "deb [signed-by=/usr/share/keyrings/som.gpg] https://packages.som.com/5.x/apt/ stable main" | tee -a /etc/apt/sources.list.d/som.list
```

4. Update the packages information.

```bash
apt-get update
```

#### Yum (RHEL/CentOS)

Add the Som repository to your Yum configuration.

1. Import the GPG key.

```bash
rpm --import https://packages.som.com/key/GPG-KEY-SOM
```

2. Add the repository.

- For RHEL-compatible systems version 8 and earlier, use the following command:

```bash
echo -e '[som]\ngpgcheck=1\ngpgkey=https://packages.som.com/key/GPG-KEY-SOM\nenabled=1\nname=EL-$releasever - Som\nbaseurl=https://packages.som.com/5.x/yum/\nprotect=1' | tee /etc/yum.repos.d/som.repo
```

- For RHEL-compatible systems version 9 and later, use the following command:

```bash
echo -e '[som]\ngpgcheck=1\ngpgkey=https://packages.som.com/key/GPG-KEY-SOM\nenabled=1\nname=EL-$releasever - Som\nbaseurl=https://packages.som.com/5.x/yum/\npriority=1' | tee /etc/yum.repos.d/som.repo
```

#### DNF (Fedora)

Add the Som repository to your DNF configuration.

1. Import the GPG key.

```bash
rpm --import https://packages.som.com/key/GPG-KEY-SOM
```

2. Add the repository.

```bash
echo -e '[som]\ngpgcheck=1\ngpgkey=https://packages.som.com/key/GPG-KEY-SOM\nenabled=1\nname=EL-$releasever - Som\nbaseurl=https://packages.som.com/5.x/yum/\npriority=1' | tee /etc/yum.repos.d/som.repo
```

### Installing the Som dashboard

1. Install the Som dashboard package.

   **APT:**

   ```bash
   apt-get -y install som-dashboard=5.0.0-1
   ```

   **Yum:**

   ```bash
   yum -y install som-dashboard-5.0.0-1
   ```

   **DNF:**

   ```bash
   dnf -y install som-dashboard-5.0.0-1
   ```

### Configuring the Som dashboard

1. Edit the `/etc/som-dashboard/opensearch_dashboards.yml` file and replace the following values:

   - **`server.host`**: This setting specifies the host of the Som dashboard server. To allow remote users to connect, set the value to the IP address or DNS name of the Som dashboard server. The value `0.0.0.0` will accept all the available IP addresses of the host.

   - **`opensearch.hosts`**: The URLs of the Som indexer instances to use for all your queries. The Som dashboard can be configured to connect to multiple Som indexer nodes in the same cluster. The addresses of the nodes can be separated by commas. For example, `["https://10.0.0.2:9200", "https://10.0.0.3:9200","https://10.0.0.4:9200"]`

   ```yaml
   server.host: 0.0.0.0
   server.port: 443
   opensearch.hosts: https://localhost:9200
   opensearch.ssl.verificationMode: certificate
   ```

### Deploying certificates

> **Note:** Make sure that a copy of the `som-certificates.tar` file, created during the initial configuration step, is placed in your working directory.

1. Replace `<DASHBOARD_NODE_NAME>` with your Som dashboard node name, the same one used in `config.yml` to create the certificates, and move the certificates to their corresponding location.

   ```bash
   NODE_NAME=<DASHBOARD_NODE_NAME>
   ```

   ```bash
   mkdir /etc/som-dashboard/certs
   tar -xf ./som-certificates.tar -C /etc/som-dashboard/certs/ ./$NODE_NAME.pem ./$NODE_NAME-key.pem ./root-ca.pem
   mv -n /etc/som-dashboard/certs/$NODE_NAME.pem /etc/som-dashboard/certs/dashboard.pem
   mv -n /etc/som-dashboard/certs/$NODE_NAME-key.pem /etc/som-dashboard/certs/dashboard-key.pem
   chmod 500 /etc/som-dashboard/certs
   chmod 400 /etc/som-dashboard/certs/*
   chown -R som-dashboard:som-dashboard /etc/som-dashboard/certs
   ```

### Starting the Som dashboard service

1. Enable and start the Som dashboard service.

   **Systemd:**

   ```bash
   systemctl daemon-reload
   systemctl enable som-dashboard
   systemctl start som-dashboard
   ```

   **SysV init:**
   Choose one option according to your operating system:

   - RPM-based operating system:

     ```bash
     chkconfig --add som-dashboard
     service som-dashboard start
     ```

   - Debian-based operating system:
     ```bash
     update-rc.d som-dashboard defaults 95 10
     service som-dashboard start
     ```

2. Edit the `/usr/share/som-dashboard/data/som/config/som.yml` file and replace `<SOM_SERVER_IP_ADDRESS>` with the IP address or hostname of the SOM server master node.

   ```yaml
   hosts:
     - default:
         url: https://<SOM_SERVER_IP_ADDRESS>
         port: 55000
         username: som-wui
         password: som-wui
         run_as: false
   ```

3. Access the Som web interface with your `admin` user credentials. This is the default administrator account for the Som indexer and it allows you to access the Som dashboard.

   - **URL**: `https://<SOM_DASHBOARD_IP_ADDRESS>`
   - **Username**: `admin`
   - **Password**: `admin`

   When you access the Som dashboard for the first time, the browser shows a warning message stating that the certificate was not issued by a trusted authority. An exception can be added in the advanced options of the web browser. For increased security, the `root-ca.pem` file previously generated can be imported to the certificate manager of the browser. Alternatively, you can configure a certificate from a trusted authority.
