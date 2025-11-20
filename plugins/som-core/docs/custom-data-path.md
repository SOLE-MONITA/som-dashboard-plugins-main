# Custom Som Data Path Configuration

## Overview

Starting with Som v4.14.0, you can configure a custom data directory path for Som files using OpenSearch Dashboards' native `path.data` configuration setting. This feature allows you to specify where Som stores its configuration files, downloads, and reports.

## Prerequisites

- Som v4.14.0 or later
- Administrative access to the Som Dashboard server
- Write permissions to the desired custom data directory

## ⚠️ Important Considerations

- **Backup**: Always backup your current configuration before making changes
- **Service Restart**: The Som Dashboard service must be restarted for changes to take effect
- **Permissions**: Ensure proper file system permissions are set on the custom directory
- **Disk Space**: Verify sufficient disk space is available in the target location

## Default Behavior

When `path.data` is not configured, Som uses the default location:

```
/usr/share/som-dashboard/data/som/
├── config/
│   └── som.yml
└── downloads/
    └── reports/
```

## Configuration Steps

### Step 1: Choose Your Custom Path

Select an appropriate directory for your Som data. Common choices:

- **Linux/Unix**: `/var/lib/som-dashboard/data`
- **Docker**: `/som-dashboard-data`
- **Custom**: Any directory with proper permissions

### Step 2: Create and Set Permissions

Create the directory and set appropriate permissions:

```bash
# Create the directory
sudo mkdir -p /var/lib/som-dashboard/data

# Set ownership and permissions
sudo chown -R som-dashboard:som-dashboard /var/lib/som-dashboard/data
sudo chmod -R 755 /var/lib/som-dashboard/data
```

### Step 3: Edit Configuration File

Edit your OpenSearch Dashboards configuration file:

**Production environments:**

```bash
sudo nano /etc/som-dashboard/opensearch_dashboards.yml
```

**Development environments:**

```bash
nano opensearch_dashboards.yml
```

### Step 4: Add path.data Setting

Add or modify the `path.data` setting in the configuration file:

```yaml
# Custom data directory
path.data: /var/lib/som-dashboard/data
```

### Step 5: Restart Som Dashboard

Restart the service to apply changes:

```bash
sudo systemctl restart som-dashboard
```

### Step 6: Verify Configuration

Check that Som created the directory structure:

```bash
ls -la /var/lib/som-dashboard/data/som/
```

You should see:

```
drwxr-xr-x som-dashboard som-dashboard config/
drwxr-xr-x som-dashboard som-dashboard downloads/
```

Check the Som Dashboard logs for any errors:

```bash
sudo tail -f /var/log/som-dashboard/som-dashboard.log
```

## Configuration Examples

### Standard Production Setup

```yaml
# /etc/som-dashboard/opensearch_dashboards.yml
path.data: /var/lib/som-dashboard/data
```

**Result**: Som files at `/var/lib/som-dashboard/data/som/`

### Docker Container

```yaml
# opensearch_dashboards.yml
path.data: /usr/share/som-dashboard/data
```

**Result**: Som files at `/usr/share/som-dashboard/data/som/`

### Network Storage

```yaml
# opensearch_dashboards.yml
path.data: /mnt/shared-storage/som-dashboard
```

**Result**: Som files at `/mnt/shared-storage/som-dashboard/som/`

## Directory Structure Created

Som automatically creates this structure within your specified `path.data`:

```
<path.data>/som/
├── config/
│   └── som.yml          # Main som configuration
└── downloads/
    └── reports/           # Generated PDF reports
```

## Migration from Default Location

If you're migrating from the default location:

### Option 1: Copy Existing Data

```bash
# Stop Som Dashboard
sudo systemctl stop som-dashboard

# Copy existing data to new location
sudo cp -r /usr/share/som-dashboard/data/som/* /var/lib/som-dashboard/data/som/

# Set permissions
sudo chown -R som-dashboard:som-dashboard /var/lib/som-dashboard/data

# Update configuration and restart
sudo systemctl start som-dashboard
```

### Option 2: Fresh Start

Simply configure the new path and let Som create new files with default settings.

## Troubleshooting

### Service Fails to Start

**Check permissions:**

```bash
ls -la /var/lib/som-dashboard/data/
sudo chown -R som-dashboard:som-dashboard /var/lib/som-dashboard/data
```

**Check disk space:**

```bash
df -h /var/lib/som-dashboard/data
```

**Check logs:**

```bash
sudo journalctl -u som-dashboard -f
```

### Directory Not Created

Verify the path.data setting in your configuration:

```bash
grep "path.data" /etc/som-dashboard/opensearch_dashboards.yml
```

Ensure the parent directory exists and is writable:

```bash
sudo mkdir -p /var/lib/som-dashboard
sudo chown som-dashboard:som-dashboard /var/lib/som-dashboard
```

### Configuration Not Applied

- Verify you edited the correct configuration file
- Ensure the YAML syntax is correct (spaces, not tabs)
- Restart the service after changes
- Check for typos in the path

## Benefits

- **Centralized Storage**: Keep all Som data in one organized location
- **Easy Backup**: Simplifies backup and restore procedures
- **Flexible Deployment**: Works with containers, network storage, and custom setups
- **No Service Modifications**: Uses standard OpenSearch Dashboards configuration
- **Backward Compatible**: Existing installations continue to work unchanged

## Security Considerations

- Ensure the custom directory has appropriate file system permissions
- Consider encryption if storing on network-attached storage
- Regular backup of the custom data directory is recommended
- Monitor disk usage to prevent storage exhaustion

## References

- **Issue**: [#7579](https://github.com/som/som-dashboard-plugins/issues/7579) - Configure Som data directory using OpenSearch Dashboards path.data setting
- **Pull Request**: [#7586](https://github.com/som/som-dashboard-plugins/pull/7586) - Implementation Details
- **Feature Available**: Som v4.14.0
