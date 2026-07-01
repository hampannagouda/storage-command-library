const INITIAL_COMMANDS = [
  // --- LINUX COMMANDS ---
  {
    id: "linux-lsblk",
    category: "Linux",
    name: "Display Block Devices",
    description: "Lists information about all available or the specified block devices. It displays details like device name, filesystem type, partition size, mount points, and UUIDs.",
    syntax: "lsblk [options]",
    example: "lsblk -o NAME,FSTYPE,SIZE,MOUNTPOINT,UUID",
    expectedOutput: `NAME        FSTYPE    SIZE MOUNTPOINT UUID
sda                  80G            
├─sda1      vfat     512M /boot/efi   A1B2-C3D4
└─sda2      ext4    79.5G /           8f7d93a1-2b8c-4a3d-9e12-7f5b3c4d2a1b
sdb                  100G            
└─sdb1      ext4     100G /mnt/data   3c4b5d6a-7e8f-9a0b-1c2d-3e4f5a6b7c8d`
  },
  {
    id: "linux-pvcreate",
    category: "Linux",
    name: "Initialize Physical Volume (LVM)",
    description: "Initializes a physical disk or partition for use as a physical volume (PV) in Logical Volume Manager (LVM).",
    syntax: "pvcreate [device_path]",
    example: "pvcreate /dev/sdb",
    expectedOutput: `Physical volume "/dev/sdb" successfully created.`
  },
  {
    id: "linux-vgcreate",
    category: "Linux",
    name: "Create LVM Volume Group",
    description: "Creates a new LVM Volume Group (VG) using one or more physical volumes that have already been initialized.",
    syntax: "vgcreate [vg_name] [pv_path...]",
    example: "vgcreate vg_data /dev/sdb",
    expectedOutput: `Volume group "vg_data" successfully created`
  },
  {
    id: "linux-lvcreate",
    category: "Linux",
    name: "Create LVM Logical Volume",
    description: "Allocates space from a volume group to create a new logical volume (LV), which acts like a partition.",
    syntax: "lvcreate -n [lv_name] -L [size] [vg_name]",
    example: "lvcreate -n lv_documents -L 50G vg_data",
    expectedOutput: `Logical volume "lv_documents" created.`
  },
  {
    id: "linux-mkfs-ext4",
    category: "Linux",
    name: "Format Ext4 Filesystem",
    description: "Formats a specific partition or LVM logical volume with the ext4 filesystem type.",
    syntax: "mkfs.ext4 [device_path]",
    example: "mkfs.ext4 /dev/vg_data/lv_documents",
    expectedOutput: `mke2fs 1.45.5 (07-Jan-2020)
Creating filesystem with 13107200 4k blocks and 3276800 inodes
Filesystem UUID: a7e384c2-901d-40c2-b9cf-1e9a7dfb2e81
Superblock backups stored on blocks: 
        32768, 98304, 163840, 229376, 294912, 819200, 884736

Allocating group tables: done                            
Writing inode tables: done                            
Creating journal (65536 blocks): done
Writing superblocks and filesystem accounting information: done`
  },
  {
    id: "linux-mount",
    category: "Linux",
    name: "Mount Filesystem",
    description: "Attaches a formatted filesystem on a block device or logical volume to a directory in the Linux directory tree.",
    syntax: "mount -t [type] [device] [mount_point]",
    example: "mount -t ext4 /dev/vg_data/lv_documents /mnt/data",
    expectedOutput: "" // No output indicates success
  },
  {
    id: "linux-multipath",
    category: "Linux",
    name: "Display Multipath Topology",
    description: "Configures, monitors, and displays current status of active active/passive multipath paths from host to SAN arrays.",
    syntax: "multipath -ll",
    example: "multipath -ll",
    expectedOutput: `mpatha (3600a09803830445474244c454e644679) dm-2 NETAPP,LUN C-Mode
size=2.0T features='1 queue_if_no_path' hwhandler='1 alua' wp=rw
|-+- policy='service-time 0' prio=50 status=active
| |- 1:0:0:1 sda 8:0   active ready running
| \`- 2:0:0:1 sdb 8:16  active ready running
\`-+- policy='service-time 0' prio=10 status=enabled
  |- 1:0:1:1 sdc 8:32  active ready running
  \`- 2:0:1:1 sdd 8:48  active ready running`
  },
  {
    id: "linux-df",
    category: "Linux",
    name: "Display Disk Free Space",
    description: "Shows filesystem disk space usage, mounting point, file type, total capacity, utilized capacity, and percentage used.",
    syntax: "df -hT",
    example: "df -hT",
    expectedOutput: `Filesystem                  Type      Size  Used Avail Use% Mounted on
udev                        devtmpfs  7.9G     0  7.9G   0% /dev
tmpfs                       tmpfs     1.6G  2.1M  1.6G   1% /run
/dev/sda2                   ext4       79G   22G   53G  30% /
/dev/sdb1                   ext4       99G   45G   49G  48% /mnt/data
/dev/mapper/vg_data-lv_doc  ext4       49G  2.4G   44G   6% /mnt/documents`
  },

  // --- SAN COMMANDS ---
  {
    id: "san-switchshow",
    category: "SAN",
    name: "Brocade Switch Configuration & Status",
    description: "Displays core information about Brocade Fibre Channel switches, including domain ID, switch status, port status, and speed settings.",
    syntax: "switchshow",
    example: "switchshow",
    expectedOutput: `switchName:     FC_Switch_A1
switchType:     109.1
switchState:    Online   
switchMode:     Native
switchRole:     Principal
switchDomain:   1
switchId:       fffc01
switchWwn:      10:00:00:05:33:88:99:aa
zoning:         ON (cfg_active_zoneset_1)
Index Port Address  Media Speed State   Proto
============================================
  0    0   010000   id    16G   Online  FC  F-Port  10:00:00:10:9b:1a:2b:3c
  1    1   010100   id    16G   Online  FC  F-Port  10:00:00:10:9b:1a:2b:3d
  2    2   010200   cu    AN    No_Light`
  },
  {
    id: "san-zoneshow",
    category: "SAN",
    name: "Show Brocade Switch Zoning Settings",
    description: "Retrieves details of defined zone configuration databases, including all zones, aliases, and currently active configurations.",
    syntax: "zoneshow",
    example: "zoneshow",
    expectedOutput: `Defined configuration:
 cfg:  cfg_zoneset_1  zone_esx_prod_1; zone_backup_1
 zone: zone_esx_prod_1
       10:00:00:10:9b:1a:2b:3c; 50:0a:09:80:8d:4b:c1:01
 zone: zone_backup_1
       10:00:00:10:9b:1a:2b:3d; 50:0a:09:80:8d:4b:c1:02
 alias: hba_esx_prod1  10:00:00:10:9b:1a:2b:3c

Active configuration:
 cfg:  cfg_active_zoneset_1
 zone: zone_esx_prod_1
       10:00:00:10:9b:1a:2b:3c
       50:0a:09:80:8d:4b:c1:01`
  },
  {
    id: "san-cisco-flogi",
    category: "SAN",
    name: "Cisco MDS Show Fabric Logins",
    description: "Displays active Fibre Channel fabric logins (FLOGI) on a Cisco MDS switch. Crucial for verifying physical cabling connectivity and HBA initialization.",
    syntax: "show flogi database",
    example: "show flogi database",
    expectedOutput: `---------------------------------------------------------------------------
INTERFACE  VSAN    FCID           PORT NAME               NODE NAME
---------------------------------------------------------------------------
fc1/1      10   0x010000  10:00:00:10:9b:1a:2b:3c  20:00:00:10:9b:1a:2b:3c
fc1/2      10   0x010200  21:00:00:24:ff:8b:4a:12  20:00:00:24:ff:8b:4a:12
Total number of entries = 2.`
  },
  {
    id: "san-rescan-fc",
    category: "SAN",
    name: "Scan Fiber Channel LUNs on Linux Host",
    description: "Triggers a bus-wide scan on all Fibre Channel adapters on a Linux system to detect newly mapped SAN LUNs without requiring a system reboot.",
    syntax: "rescan-scsi-bus.sh [options]",
    example: "rescan-scsi-bus.sh -a",
    expectedOutput: `Scanning SCSI subsystem for new devices
Scanning host 1 for SCSI target IDs 0-7, LUNs 0-7
Scanning host 2 for SCSI target IDs 0-7, LUNs 0-7
Reported LUNs: 2
Searching for target 0 on host 1...
Target 0 LUN 1 exists
Target 0 LUN 2 is NEW: Vendor: NETAPP   Model: LUN C-Mode       Rev: 9700
  Type:   Direct-Access                    ANSI SCSI revision: 05
1 new device(s) found.`
  },

  // --- NAS COMMANDS ---
  {
    id: "nas-nfs-mount",
    category: "NAS",
    name: "Mount NFS v4 Share",
    description: "Mounts a Network File System (NFS) share from a remote NAS storage system to a local directory path with resilient mount options.",
    syntax: "mount -t nfs -o [options] [nas_ip]:[export_path] [local_path]",
    example: "mount -t nfs -o rw,hard,intr,rsize=1048576,wsize=1048576 192.168.1.50:/volume1/nfs_share /mnt/nfs",
    expectedOutput: "" // No output indicates success
  },
  {
    id: "nas-cifs-mount",
    category: "NAS",
    name: "Mount SMB/CIFS Share",
    description: "Mounts a Windows-compatible SMB (Server Message Block) / CIFS share from a NAS server to a local Linux directory path.",
    syntax: "mount -t cifs -o [options] //[nas_ip]/[share_name] [local_path]",
    example: "mount -t cifs -o username=admin,password=SecretPass123,domain=corp,iocharset=utf8 //192.168.1.50/smb_share /mnt/smb",
    expectedOutput: "" // No output indicates success
  },
  {
    id: "nas-netapp-volshow",
    category: "NAS",
    name: "NetApp ONTAP Show Volume List",
    description: "Displays summary information about volumes configured in a NetApp ONTAP Storage Virtual Machine (SVM), showing size, state, junction path, and SVM name.",
    syntax: "volume show",
    example: "volume show -vserver svm_nas_prod",
    expectedOutput: `Vserver   Volume       Aggregate    State      Size       Used      Percent
--------- ------------ ------------ ---------- ---------- --------- -------
svm_nas_prod vol_nfs_01   aggr_sas_1   online     1.50TB     923.4GB   60%
svm_nas_prod vol_smb_02   aggr_sas_2   online     500GB      120.5GB   24%
2 entries were displayed.`
  },
  {
    id: "nas-showmount",
    category: "NAS",
    name: "List Remote NFS Exported Shares",
    description: "Queries a remote server or NAS filer to show all NFS directory shares available for mounting to this host.",
    syntax: "showmount -e [nas_ip_or_hostname]",
    example: "showmount -e 192.168.1.50",
    expectedOutput: `Export list for 192.168.1.50:
/volume1/nfs_share  *
/volume1/backup     192.168.1.0/24
/volume2/vmware     192.168.1.10,192.168.1.11`
  },

  // --- VMWARE COMMANDS ---
  {
    id: "vmware-esxcli-core",
    category: "VMware",
    name: "List ESXi Physical Storage Devices",
    description: "Queries the ESXi storage subsystem to list all visible physical SCSI/FC/iSCSI storage devices, displaying VMkernel display name, operational status, size, and vendor model info.",
    syntax: "esxcli storage core device list",
    example: "esxcli storage core device list",
    expectedOutput: `naa.600a09803830445474244c454e644679
   Display Name: NETAPP Fibre Channel Disk (naa.600a09803830445474244c454e644679)
   Has Settable Display Name: true
   Size: 2097152MB
   Device Type: Direct-Access
   Multipath Plugin: NMP
   Devfs Path: /vmfs/devices/disks/naa.600a09803830445474244c454e644679
   Vendor: NETAPP
   Model: LUN C-Mode
   Revision: 9700
   SCSI Level: 5
   Is Pseudo: false
   Status: on
   Is RDM Capable: true
   Is Local: false
   Is SSD: true`
  },
  {
    id: "vmware-vmkfstools",
    category: "VMware",
    name: "Clone & Convert Virtual Disk (VMDK)",
    description: "Clones a virtual disk (.vmdk file) and optionally changes its provisioning format (e.g., thick to thin provisioning). This is highly useful for storage reclamation.",
    syntax: "vmkfstools -i [source_vmdk] -d [provisioning_format] [destination_vmdk]",
    example: "vmkfstools -i /vmfs/volumes/datastore1/VM1/disk.vmdk -d thin /vmfs/volumes/datastore2/VM1/clone.vmdk",
    expectedOutput: `Destination disk format: VMFS thin-provisioned
Cloning disk '/vmfs/volumes/datastore1/VM1/disk.vmdk'...
Clone: 100% done.`
  },
  {
    id: "vmware-rescan",
    category: "VMware",
    name: "Rescan ESXi Host Storage Adapters",
    description: "Triggers a full rescan on all Host Bus Adapters (HBAs) to discover new storage devices and refresh VMFS datastore tables.",
    syntax: "esxcli storage core adapter rescan --all",
    example: "esxcli storage core adapter rescan --all",
    expectedOutput: "" // No output indicates success
  },

  // --- POWERSHELL COMMANDS ---
  {
    id: "powershell-getdisk",
    category: "PowerShell",
    name: "List System Disks",
    description: "Queries all connected disks visible to the OS, displaying their operational status, layout type, partition style (MBR/GPT), size, and connection type.",
    syntax: "Get-Disk",
    example: "Get-Disk",
    expectedOutput: `Number Friendly Name             Serial Number                    HealthStatus         OperationalStatus      Total Size Partition Style
------ -------------             -------------                    ------------         -----------------      ---------- ---------------
0      SAMSUNG MZVLB512HBJQ-0000 S401NX0N418491                   Healthy              Online                  476.94 GB GPT            
1      NETAPP LUN C-Mode Multip  830445474244                     Healthy              Online                     2.00 TB GPT`
  },
  {
    id: "powershell-initdisk",
    category: "PowerShell",
    name: "Initialize Raw Disk",
    description: "Prepares a raw offline disk for formatting and allocation by setting its layout style (usually GPT for modern large drives).",
    syntax: "Initialize-Disk -Number [disk_num] -PartitionStyle [MBR/GPT]",
    example: "Initialize-Disk -Number 1 -PartitionStyle GPT",
    expectedOutput: "" // No output indicates success
  },
  {
    id: "powershell-newpartition",
    category: "PowerShell",
    name: "Create Disk Partition",
    description: "Creates a partition on a raw initialized disk. Automatically allocates available space and can assign the next available drive letter.",
    syntax: "New-Partition -DiskNumber [disk_num] -UseMaximumSize -AssignDriveLetter",
    example: "New-Partition -DiskNumber 1 -UseMaximumSize -AssignDriveLetter",
    expectedOutput: `   DiskPath: \\\\?\\PhysicalDrive1

PartitionNumber  DriveLetter Offset                                       Size Type
---------------  ----------- ------                                       ---- ----
1                E           1048576                                   2.00 TB Basic`
  },
  {
    id: "powershell-formatvol",
    category: "PowerShell",
    name: "Format Volume",
    description: "Formats an existing volume or partition with a filesystem (NTFS or ReFS) and assigns a drive label.",
    syntax: "Format-Volume -DriveLetter [letter] -FileSystem [type] -NewFileSystemLabel [label]",
    example: "Format-Volume -DriveLetter E -FileSystem NTFS -NewFileSystemLabel \"SAN_Data\"",
    expectedOutput: `DriveLetter FileSystemLabel FileSystem DriveType HealthStatus SizeRemaining      Size
----------- --------------- ---------- --------- ------------ -------------      ----
E           SAN_Data        NTFS       Fixed     Healthy            1.99 TB   2.00 TB`
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { INITIAL_COMMANDS };
}
