# Uninstalling the Som dashboard

Follow the step below to uninstall the Som dashboard using your package manager.

## Remove the Som dashboard installation.

**APT**

```bash
apt-get remove --purge som-dashboard -y
```

**Yum**

```bash
yum remove som-dashboard -y
rm -rf /var/lib/som-dashboard/
rm -rf /usr/share/som-dashboard/
rm -rf /etc/som-dashboard/
```

**DNF**

```bash
dnf remove som-dashboard -y
rm -rf /var/lib/som-dashboard/
rm -rf /usr/share/som-dashboard/
rm -rf /etc/som-dashboard/
```
