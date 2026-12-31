variable "aws_vpc" {
    description = "cidr block"
    default = "10.0.0.0/16"
}

variable "aws_subnet" {
    description = "aws subnet"
    default = "10.0.1.0/24"
}

variable "availability_zone" {
    description = "aws availability zone"
    default = "ap-south-1a"
}

variable "aws_route_table_cidr" {
    description = "aws route table"
    default = "0.0.0.0/0"
}

variable "sg_ssh_port" {
    description = "aws sg port"
    default = "22"
}

variable "sg_app_port" {
    description = "aws sg port"
    default = "8080"
}

variable "aws_instance_type" {
    description = "aws instance type"
    default = "t3.micro"
}

variable "aws_instance_name" {
    description = "aws instance name"
    type        = string 
}
variable "AWS_ACCESS_KEY_ID" {
    description = "aws access key id"
    type        = string 
    sensitive   = true 
}

variable "AWS_SECRET_ACCESS_KEY" {
    description = "aws secret access key"
    type        = string 
    sensitive   = true 
}

variable "AWS_REGION" {
    description = "aws region"
    default = "ap-south-1"
}

variable "AWS_BUCKET_NAME" {
    description = "aws bucket name"
    type        = string 
}

variable "DB_HOST" {
    description = "db host"
    type        = string 
    sensitive   = true 
}

variable "DB_USER" {
    description = "db username"
    type        = string 
    sensitive   = true 
}

variable "DB_PASSWORD" {
    description = "db password"
    type        = string 
    sensitive   = true 
}

variable "DB_NAME" {
    description = "db name"
    type        = string 
}

variable "DB_PORT" {
    description = "db port"
    default = "3306"
}

