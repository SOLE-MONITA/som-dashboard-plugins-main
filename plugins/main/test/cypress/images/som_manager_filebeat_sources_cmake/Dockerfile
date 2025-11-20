FROM ubuntu:18.04

ARG SOM_VERSION
ARG FILEBEAT_VERSION
ARG FILEBEAT_SOM_TEMPLATE_URL
ARG FILEBEAT_SOM_MODULE_URL

COPY --chown=root:root preloaded-vars.conf supervisord.conf /tmp/
COPY --chown=root:root entrypoint.sh /scripts/entrypoint.sh

RUN apt-get update -y \
    && apt-get -y install supervisor python git gnupg2 gcc make vim wget build-essential \
        libc6-dev libc6-dev-mips64-cross curl policycoreutils automake autoconf libtool apt-transport-https lsb-release python-cryptography \
    && wget -O - https://apt.kitware.com/keys/kitware-archive-latest.asc 2>/dev/null | gpg --dearmor - | tee /etc/apt/trusted.gpg.d/kitware.gpg >/dev/null \
    && echo "deb https://apt.kitware.com/ubuntu/ bionic main" | tee -a /etc/apt/sources.list.d/cmake.list \
    && apt-get update -y \
    && apt-get install cmake -y \
    && rm -rf /var/lib/apt/lists/* \
    && mkdir -p /var/log/supervisor \
    && mv /tmp/supervisord.conf /etc/supervisor/conf.d/ \
    && curl -Ls https://github.com/som/som/archive/$SOM_VERSION.tar.gz | tar zx \
    && SOM_TMP_INSTALLER_DIRECTORY="/$(ls | grep som)" \
    && cp /tmp/preloaded-vars.conf $SOM_TMP_INSTALLER_DIRECTORY/etc/ \
    && $SOM_TMP_INSTALLER_DIRECTORY/install.sh \
    && rm -rf $SOM_TMP_INSTALLER_DIRECTORY \
    && curl -so /tmp/filebeat-installer.deb https://artifacts.elastic.co/downloads/beats/filebeat/filebeat-oss-$FILEBEAT_VERSION-amd64.deb \
    && dpkg -i /tmp/filebeat-installer.deb \
    && curl -so /etc/filebeat/som-template.json $FILEBEAT_SOM_TEMPLATE_URL \
    && curl -s $FILEBEAT_SOM_MODULE_URL | tar -xvz -C /usr/share/filebeat/module

ENTRYPOINT /scripts/entrypoint.sh

WORKDIR /var/ossec

EXPOSE 514
EXPOSE 1514
EXPOSE 1515
EXPOSE 1516
EXPOSE 55000

### Variables ###

## Arguments
# SOM_VERSION - Define the Som branch/tag to install. [SOM_VERSION=4.1.0]
# FILEBEAT_VERSION - Filebeat Version
# FILEBEAT_SOM_TEMPLATE_URL - Link with the Som template. [FILEBEAT_SOM_TEMPLATE_URL=https://raw.githubusercontent.com/som/som/4.0/extensions/elasticsearch/7.x/som-template.json]
# FILEBEAT_SOM_MODULE_URL - Link with the Som Filebeat module. [FILEBEAT_SOM_MODULE_URL=https://packages.som.com/4.x/filebeat/som-filebeat-0.4.tar.gz]
