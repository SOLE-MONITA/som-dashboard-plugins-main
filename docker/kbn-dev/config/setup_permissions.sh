#/bin/sh

# X-Pack environment utility which:
#   - creates the "som_app" user
#   - creates the "som_indices" role
#   - maps the "som_indices" role to the "som_app" user

# Elasticsearch host
elasticsearch_admin="elastic"
elasticsearch_admin_password="SecretPassword"
elasticsearch_host="https://${1-localhost}:9200"

# User, roles and role mapping definition
som_indices_role="som_indices"
som_indices_pattern="som-*"
som_user_username="som_app"
som_user_password="som_app"
kibana_system_role="kibana_system"

exit_with_message(){
  echo $1;
  exit 1;
}

# Create "som_indices" role
echo " Creating '$som_indices_role' role..."
curl \
  -X POST \
  -H 'Content-Type: application/json' \
  -k -u $elasticsearch_admin:$elasticsearch_admin_password \
  $elasticsearch_host/_security/role/$som_indices_role -d@- << EOF || exit_with_message "Error creating $som_indices_role role"
{
  "cluster": [ "all" ],
  "indices": [
    {
      "names" : [ "$som_indices_pattern" ],
      "privileges": [ "all" ]
    }
  ]
}
EOF
echo ""

# Create "som_user" user
echo "Creating "$som_user_username" user..."
curl \
  -X POST \
  -H 'Content-Type: application/json' \
  -k -u $elasticsearch_admin:$elasticsearch_admin_password \
  $elasticsearch_host/_security/user/$som_user_username -d@- << EOF || exit_with_message "Error creating $som_user_username user"
{
  "username" : "$som_user_username",
  "password" : "$som_user_password",
  "roles" : [ "$kibana_system_role", "$som_indices_role" ],
  "full_name" : "",
  "email" : ""
}
EOF
echo ""
