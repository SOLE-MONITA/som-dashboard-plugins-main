# Install dependencies
apt update
apt install -y debconf adduser procps curl

# Install Som indexer
dpkg -i /installer/som-indexer.deb

# Remove package installer
rm /installer/som-indexer.deb
