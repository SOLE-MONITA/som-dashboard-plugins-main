#!/bin/bash

# Change permissions
chown -R som-indexer:som-indexer /etc/som-indexer
chown -R som-indexer:som-indexer /etc/som-indexer/certs
chown -R som-indexer:som-indexer /var/lib/os1

# Start service
runuser som-indexer --shell=/bin/bash --command=/usr/share/som-indexer/bin/opensearch
