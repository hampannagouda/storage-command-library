const INITIAL_COMMANDS = [
  // ==========================================
  // --- LINUX STORAGE COMMANDS ---
  // ==========================================
  {
    id: "linux-lsblk",
    category: "Linux",
    name: "Identify Storage Devices",
    description: "Lists all available block devices, partition tables, and mount points in a clear tree layout. Essential first step to verify disk connectivity.",
    syntax: "lsblk -o NAME,FSTYPE,SIZE,MOUNTPOINT,UUID",
    example: "lsblk -o NAME,FSTYPE,SIZE,MOUNTPOINT,UUID",
    expectedOutput: `NAME        FSTYPE    SIZE MOUNTPOINT UUID
sda                  80G            
├─sda1      vfat     512M /boot/efi   A1B2-C3D4
└─sda2      ext4    79.5G /           8f7d93a1-2b8c-4a3d-9e12-7f5b3c4d2a1b
sdb                  100G            
└─sdb1      ext4     100G /mnt/data   3c4b5d6a-7e8f-9a0b-1c2d-3e4f5a6b7c8d`
  },
  {
    id: "linux-df",
    category: "Linux",
    name: "Check Free Disk Space",
    description: "Displays summary of disk space usage, capacity, and active mount directories in human-readable sizes.",
    syntax: "df -hT",
    example: "df -hT",
    expectedOutput: `Filesystem                  Type      Size  Used Avail Use% Mounted on
/dev/sda2                   ext4       79G   22G   53G  30% /
/dev/sdb1                   ext4       99G   45G   49G  48% /mnt/data`
  },
  {
    id: "linux-du",
    category: "Linux",
    name: "Check Directory Size",
    description: "Calculates and displays the exact disk space used by directories and files, highlighting storage hogs.",
    syntax: "du -sh [directory_path]",
    example: "du -sh /var/log/*",
    expectedOutput: `12M     /var/log/alternatives.log
4.0K    /var/log/apache2
244M    /var/log/journal
1.2M    /var/log/syslog`
  },
  {
    id: "linux-fdisk-list",
    category: "Linux",
    name: "Show Partition Tables",
    description: "Lists all physical storage devices, sizes, sector layouts, and system partition types present on the machine.",
    syntax: "fdisk -l",
    example: "fdisk -l",
    expectedOutput: `Disk /dev/sda: 80 GiB, 85899345920 bytes, 167772160 sectors
Disk model: Virtual Disk
Units: sectors of 1 * 512 = 512 bytes
Sector size (logical/physical): 512 bytes / 512 bytes

Device      Start       End   Sectors  Size Type
/dev/sda1    2048   1050623   1048576  512M EFI System
/dev/sda2 1050624 167770111 166719488 79.5G Linux filesystem`
  },
  {
    id: "linux-parted",
    category: "Linux",
    name: "Create Partition (GPT/MBR)",
    description: "Opens the parted tool command interface to define disk layouts and construct partition walls on a target drive.",
    syntax: "parted [device] mklabel [gpt/msdos]",
    example: "parted /dev/sdb mklabel gpt",
    expectedOutput: `Information: You may need to update /etc/fstab.`
  },
  {
    id: "linux-mkfs-ext4",
    category: "Linux",
    name: "Format Disk partition (Ext4)",
    description: "Initializes and constructs an Ext4 filesystem structure on a partitioned device space to make it ready for data storage.",
    syntax: "mkfs.ext4 [device_path]",
    example: "mkfs.ext4 /dev/sdb1",
    expectedOutput: `mke2fs 1.45.5 (07-Jan-2020)
Creating filesystem with 26214400 4k blocks and 6553600 inodes
Filesystem UUID: a7e384c2-901d-40c2-b9cf-1e9a7dfb2e81
Writing superblocks and filesystem accounting information: done`
  },
  {
    id: "linux-mkfs-xfs",
    category: "Linux",
    name: "Format Disk Partition (XFS)",
    description: "Initializes and formats a device partition with the high-performance enterprise XFS filesystem.",
    syntax: "mkfs.xfs -f [device_path]",
    example: "mkfs.xfs -f /dev/sdb1",
    expectedOutput: `meta-data=/dev/sdb1              isize=512    agcount=4, agsize=6553600 blks
         =                       sectsz=512   attr=2, projid32bit=1
data     =                       bsize=4096   blocks=26214400, imaxpct=25
naming   =version 2              bsize=4096   ascii-ci=0, ftype=1
log      =internal log           bsize=4096   blocks=12800, version=2`
  },
  {
    id: "linux-mount",
    category: "Linux",
    name: "Mount Storage Directory",
    description: "Attaches a physical disk partition to a folder path in the system tree, making files readable.",
    syntax: "mount [device] [mount_point]",
    example: "mount /dev/sdb1 /mnt/data",
    expectedOutput: "" // Success
  },
  {
    id: "linux-umount",
    category: "Linux",
    name: "Unmount Storage Device",
    description: "Detaches a mounted device from its system directory safely, ensuring all cached writes are saved to disk.",
    syntax: "umount [mount_point_or_device]",
    example: "umount /mnt/data",
    expectedOutput: "" // Success
  },
  {
    id: "linux-rescan-scsi",
    category: "Linux",
    name: "Scan for New SCSI LUNs",
    description: "Triggers a kernel-level hardware bus check to detect newly assigned SCSI storage drives without rebooting.",
    syntax: "echo \"- - -\" > /sys/class/scsi_host/[host_number]/scan",
    example: "echo \"- - -\" > /sys/class/scsi_host/host0/scan",
    expectedOutput: "" // Success
  },
  {
    id: "linux-pvcreate",
    category: "Linux",
    name: "LVM: Initialize Physical Volume",
    description: "Marks a raw disk or partition as usable by the Logical Volume Manager (LVM) system.",
    syntax: "pvcreate [device]",
    example: "pvcreate /dev/sdb1",
    expectedOutput: `Physical volume "/dev/sdb1" successfully created.`
  },
  {
    id: "linux-vgcreate",
    category: "Linux",
    name: "LVM: Create Volume Group",
    description: "Combines one or more LVM physical volumes into a single virtual storage pool.",
    syntax: "vgcreate [vg_name] [pv_path]",
    example: "vgcreate vg_storage /dev/sdb1",
    expectedOutput: `Volume group "vg_storage" successfully created`
  },
  {
    id: "linux-lvcreate",
    category: "Linux",
    name: "LVM: Create Logical Volume",
    description: "Allocates storage space out of a Volume Group to carve out a new partition space for mounting.",
    syntax: "lvcreate -L [size] -n [lv_name] [vg_name]",
    example: "lvcreate -L 50G -n lv_data vg_storage",
    expectedOutput: `Logical volume "lv_data" created.`
  },
  {
    id: "linux-lvextend",
    category: "Linux",
    name: "LVM: Extend Logical Volume",
    description: "Increases the boundary limit of an LVM logical volume (adds more gigabytes from the storage pool).",
    syntax: "lvextend -L +[size] [lv_path]",
    example: "lvextend -L +20G /dev/vg_storage/lv_data",
    expectedOutput: `Size of logical volume vg_storage/lv_data changed from 50.00 GiB to 70.00 GiB.
Logical volume vg_storage/lv_data successfully resized.`
  },
  {
    id: "linux-resize2fs",
    category: "Linux",
    name: "Grow Ext4 Filesystem",
    description: "Expands the Ext4 format structure to occupy the new physical bounds after growing an LVM volume.",
    syntax: "resize2fs [lv_path]",
    example: "resize2fs /dev/vg_storage/lv_data",
    expectedOutput: `resize2fs 1.45.5 (07-Jan-2020)
Filesystem at /dev/vg_storage/lv_data is mounted on /mnt/data; on-line resizing required
old_desc_blocks = 7, new_desc_blocks = 9
The filesystem on /dev/vg_storage/lv_data is now 18350080 (4k) blocks long.`
  },
  {
    id: "linux-xfs-grow",
    category: "Linux",
    name: "Grow XFS Filesystem",
    description: "Expands the XFS format structure to align with newly resized underlying LVM partitions.",
    syntax: "xfs_growfs [mount_point]",
    example: "xfs_growfs /mnt/data",
    expectedOutput: `meta-data=/dev/mapper/vg_storage-lv_data isize=512  agcount=4
data     =                       bsize=4096   blocks=13107200, imaxpct=25
         =                       sunit=0      swidth=0 blks
naming   =version 2              bsize=4096   ascii-ci=0, ftype=1
log      =internal               bsize=4096   blocks=12800, version=2
         =                       sectsz=512   sunit=0 blks, lazy-count=1
realtime =none                   extsz=4096   blocks=0, rtextents=0
data blocks changed from 13107200 to 18350080`
  },
  {
    id: "linux-multipath",
    category: "Linux",
    name: "Check Multipath Path Health",
    description: "Monitors failover paths and verifies redundancy mapping layout to Fiber Channel target ports.",
    syntax: "multipath -ll",
    example: "multipath -ll",
    expectedOutput: `mpatha (3600a09803830445474244c454e644679) dm-2 NETAPP,LUN C-Mode
size=2.0T features='1 queue_if_no_path' hwhandler='1 alua' wp=rw
|-+- policy='service-time 0' prio=50 status=active
| |- 1:0:0:1 sda 8:0   active ready running
| \`- 2:0:0:1 sdb 8:16  active ready running`
  },
  {
    id: "linux-wwid",
    category: "Linux",
    name: "Retrieve SCSI Disk WWID",
    description: "Queries device descriptor registries to expose unique disk hardware WWIDs, crucial for matching device maps.",
    syntax: "/lib/udev/scsi_id --whitelisted --device=[device_path]",
    example: "/lib/udev/scsi_id --whitelisted --device=/dev/sdb",
    expectedOutput: "3600a09803830445474244c454e644679"
  },

  // ==========================================
  // --- SAN STORAGE COMMANDS ---
  // ==========================================
  {
    id: "san-switchshow",
    category: "SAN",
    name: "Brocade: Show Switch Status",
    description: "Displays general hardware indicators, online states, IP configurations, and active port counts on Brocade switches.",
    syntax: "switchshow",
    example: "switchshow",
    expectedOutput: `switchName:     FC_Switch_A1
switchState:    Online   
switchRole:     Principal
switchDomain:   1
zoning:         ON (cfg_active_zoneset_1)
Index Port Address  Media Speed State   Proto
============================================
  0    0   010000   id    16G   Online  FC  F-Port  10:00:00:10:9b:1a:2b:3c`
  },
  {
    id: "san-zoneshow",
    category: "SAN",
    name: "Brocade: Show Zoning Database",
    description: "Lists active and defined switch aliases, fabric memberships, zoning groupings, and active config set profiles.",
    syntax: "zoneshow",
    example: "zoneshow",
    expectedOutput: `Defined configuration:
 cfg:  cfg_zoneset_1  zone_esx_prod_1
 zone: zone_esx_prod_1
       10:00:00:10:9b:1a:2b:3c; 50:0a:09:80:8d:4b:c1:01
Active configuration:
 cfg:  cfg_active_zoneset_1`
  },
  {
    id: "san-alicreate",
    category: "SAN",
    name: "Brocade: Create Member Alias",
    description: "Creates an alias mapping a human-friendly name to a target WWN descriptor to simplify zoning configurations.",
    syntax: "alicreate \"[alias_name]\", \"[wwn]\"",
    example: "alicreate \"hba_esx_prod1\", \"10:00:00:10:9b:1a:2b:3c\"",
    expectedOutput: "" // Success
  },
  {
    id: "san-zonecreate",
    category: "SAN",
    name: "Brocade: Construct Access Zone",
    description: "Creates a secure fabric zone grouping host aliases and target array port parameters together.",
    syntax: "zonecreate \"[zone_name]\", \"[member1; member2; ...]\"",
    example: "zonecreate \"zone_esx_prod_1\", \"hba_esx_prod1; array_port_1a\"",
    expectedOutput: "" // Success
  },
  {
    id: "san-cfgadd",
    category: "SAN",
    name: "Brocade: Add Zone to Configuration",
    description: "Inserts a newly defined zone map partition layout into an existing zoning database configuration profile.",
    syntax: "cfgadd \"[cfg_name]\", \"[zone_name]\"",
    example: "cfgadd \"cfg_zoneset_1\", \"zone_esx_prod_1\"",
    expectedOutput: "" // Success
  },
  {
    id: "san-cfgenable",
    category: "SAN",
    name: "Brocade: Enable Active Configuration",
    description: "Compiles and enforces a target configuration layout live across the SAN switch fabric.",
    syntax: "cfgenable \"[cfg_name]\"",
    example: "cfgenable \"cfg_zoneset_1\"",
    expectedOutput: `You are about to enable a new zoning configuration.
This action will replace the active zoning configuration.
Do you want to enable 'cfg_zoneset_1' (yes, y, no, n): [y]
Enabling configuration. Done.`
  },
  {
    id: "san-cfgsave",
    category: "SAN",
    name: "Brocade: Save Fabric Zoning",
    description: "Commits current zoning database updates from RAM to switch flash memory storage persistently.",
    syntax: "cfgsave",
    example: "cfgsave",
    expectedOutput: `You are about to save the zoning database permanent changes.
Do you want to save (yes, y, no, n): [y]
Saving database. Done.`
  },
  {
    id: "san-sfpshow",
    category: "SAN",
    name: "Brocade: Read Transceiver Diagnostics",
    description: "Exposes interface optical transceiver details including temperature, voltages, laser transmission levels, and port speeds.",
    syntax: "sfpshow [port_number]",
    example: "sfpshow 1/1",
    expectedOutput: `Identifier:  3-Pin SFP
Connector:   LC Connector
Wavelength:  850 (nm)
TX Power:    -2.4  dBm (Normal range: -8.0 to 0.0)
RX Power:    -3.1  dBm (Normal range: -10.0 to 0.0)
State:       Normal`
  },
  {
    id: "san-mds-flogi",
    category: "SAN",
    name: "Cisco MDS: Show Fabric Logins",
    description: "Queries active switch fabric entry ports to display WWNs, operational speeds, and virtual network IDs.",
    syntax: "show flogi database",
    example: "show flogi database",
    expectedOutput: `---------------------------------------------------------------------------
INTERFACE  VSAN    FCID           PORT NAME               NODE NAME
---------------------------------------------------------------------------
fc1/1      10   0x010000  10:00:00:10:9b:1a:2b:3c  20:00:00:10:9b:1a:2b:3c
fc1/2      10   0x010200  21:00:00:24:ff:8b:4a:12  20:00:00:24:ff:8b:4a:12`
  },
  {
    id: "san-mds-zoneset",
    category: "SAN",
    name: "Cisco MDS: Show Active Zoneset",
    description: "Retrieves details of active zone definitions and VSAN port mappings enforced on a Cisco MDS module.",
    syntax: "show zoneset active vsan [vsan_id]",
    example: "show zoneset active vsan 10",
    expectedOutput: `zoneset name zs_prod_vsan10 vsan 10
  zone name z_esx_prod1 vsan 10
    *fcid 0x010000 [pwwn 10:00:00:10:9b:1a:2b:3c]
    *fcid 0x010500 [pwwn 50:0a:09:80:8d:4b:c1:01]`
  },
  {
    id: "san-fc-host",
    category: "SAN",
    name: "Linux Host: Read HBA WWN Port Status",
    description: "Displays connected Fiber Channel HBA speed, port state, and WWPN numbers on a Linux host.",
    syntax: "systool -c fc_host -v",
    example: "systool -c fc_host -v",
    expectedOutput: `Class = "fc_host"
  Class Device = "host1"
    port_name           = "0x21000024ff8b4a12"
    port_state          = "Online"
    supported_speeds    = "4 Gbit, 8 Gbit, 16 Gbit"
    speed               = "16 Gbit"`
  },

  // ==========================================
  // --- NAS STORAGE COMMANDS ---
  // ==========================================
  {
    id: "nas-nfs3-mount",
    category: "NAS",
    name: "Mount NFS v3 Share",
    description: "Mounts a remote NFS v3 storage export onto a local directory path with resilient mount options.",
    syntax: "mount -t nfs -o vers=3,proto=tcp,nolock [nas_ip]:[export_path] [local_path]",
    example: "mount -t nfs -o vers=3,proto=tcp,nolock 192.168.1.50:/vol/nfs_prod /mnt/nfs",
    expectedOutput: "" // Success
  },
  {
    id: "nas-nfs4-mount",
    category: "NAS",
    name: "Mount NFS v4 Share",
    description: "Mounts an NFS v4 export folder. Enforces ACL attributes, file locks, and large buffer transmission options.",
    syntax: "mount -t nfs -o vers=4,rw,hard,intr,rsize=1048576,wsize=1048576 [nas_ip]:[export_path] [local_path]",
    example: "mount -t nfs -o vers=4,rw,hard,intr,rsize=1048576,wsize=1048576 192.168.1.50:/vol/nfs_prod /mnt/nfs",
    expectedOutput: "" // Success
  },
  {
    id: "nas-smb-mount",
    category: "NAS",
    name: "Mount CIFS / SMB Share",
    description: "Mounts a Windows-compatible SMB directory onto a Linux local mount path using custom credentials.",
    syntax: "mount -t cifs -o username=[user],password=[pass],domain=[dom] //[nas_ip]/[share_name] [local_path]",
    example: "mount -t cifs -o username=nas_admin,password=Secure99,domain=corp //192.168.1.50/cifs_prod /mnt/smb",
    expectedOutput: "" // Success
  },
  {
    id: "nas-showmount",
    category: "NAS",
    name: "List Remote NFS Export Rules",
    description: "Queries a remote server or NAS storage filer to see which folder exports are available for mounting to this host.",
    syntax: "showmount -e [nas_ip]",
    example: "showmount -e 192.168.1.50",
    expectedOutput: `Export list for 192.168.1.50:
/vol/nfs_prod       *
/vol/backup_share   192.168.1.0/24`
  },
  {
    id: "nas-server-exports",
    category: "NAS",
    name: "Linux NFS Server: View Active Exports",
    description: "Shows currently active folder exports and authorization parameters configured on a Linux NFS server.",
    syntax: "exportfs -v",
    example: "exportfs -v",
    expectedOutput: `/vol/nfs_prod    192.168.1.10(rw,sync,wdelay,no_root_squash,no_subtree_check)`
  },
  {
    id: "nas-server-reload",
    category: "NAS",
    name: "Linux NFS Server: Reload Exports",
    description: "Refreshes and syncs the NFS daemon exports tables after changes to the '/etc/exports' file without restarting services.",
    syntax: "exportfs -ra",
    example: "exportfs -ra",
    expectedOutput: "" // Success
  },
  {
    id: "nas-netapp-svm",
    category: "NAS",
    name: "NetApp ONTAP: Show SVM / Vservers",
    description: "Lists active Storage Virtual Machines (SVMs) configured on a NetApp cluster, displaying protocols and operational state.",
    syntax: "vserver show",
    example: "vserver show",
    expectedOutput: `AdminState  OperationalState  Protocols
----------  ----------------  ---------
running     running           nfs, cifs`
  },
  {
    id: "nas-netapp-volume",
    category: "NAS",
    name: "NetApp ONTAP: Show Volumes",
    description: "Queries NetApp ONTAP SVMs to list all volumes, aggregate parents, configurations, and disk space usage stats.",
    syntax: "volume show -vserver [svm_name]",
    example: "volume show -vserver svm_nas_prod",
    expectedOutput: `Vserver          Volume       Aggregate    State      Size       Used      Percent
---------------  ------------ ------------ ---------- ---------- --------- -------
svm_nas_prod     vol_nfs_01   aggr_sas_1   online     1.50TB     923.4GB   60%`
  },
  {
    id: "nas-netapp-aggregate",
    category: "NAS",
    name: "NetApp ONTAP: Show Aggregates",
    description: "Displays status of physical RAID groups and storage aggregate pools configured on NetApp controller nodes.",
    syntax: "storage aggregate show",
    example: "storage aggregate show",
    expectedOutput: `Aggregate     Size Available Used% State   #Disks  Type      RAID Status
--------- -------- --------- ----- ------- ------  --------  -----------
aggr_sas_1  8.50TB    2.40TB   71% online      24  sas       raid_dp, normal`
  },
  {
    id: "nas-netapp-junction",
    category: "NAS",
    name: "NetApp ONTAP: Show Junction Paths",
    description: "Lists junctions and mount folders within the SVM volume namespace tree, mapping volume names to NFS path targets.",
    syntax: "volume show -fields junction-path",
    example: "volume show -fields junction-path",
    expectedOutput: `vserver      volume     junction-path
-----------  ---------- -------------
svm_nas_prod vol_nfs_01 /vol/nfs_prod`
  },

  // ==========================================
  // --- VMWARE STORAGE COMMANDS ---
  // ==========================================
  {
    id: "vmware-esxcli-adapters",
    category: "VMware",
    name: "ESXi: List Host HBAs",
    description: "Lists all storage controller interface adapters (FC, iSCSI, SAS HBAs) detected by the ESXi hypervisor, with driver status.",
    syntax: "esxcli storage core adapter list",
    example: "esxcli storage core adapter list",
    expectedOutput: `HBA Name  Driver    Link State  UID                   Description
--------  --------  ----------  --------------------  -----------
vmhba1    qlnativefc  link-up   fc.20000024ff8b4a12   QLogic QLE2562
vmhba64   iscsi_vmk   link-up   iscsi.vmhba64         Software iSCSI`
  },
  {
    id: "vmware-esxcli-devices",
    category: "VMware",
    name: "ESXi: List Physical LUN Devices",
    description: "Lists all physical SCSI/FC LUN volumes mapped to the ESXi host, displaying VMkernel hardware paths and device IDs.",
    syntax: "esxcli storage core device list",
    example: "esxcli storage core device list",
    expectedOutput: `naa.600a09803830445474244c454e644679
   Display Name: NETAPP Fibre Channel Disk
   Size: 2097152MB
   Multipath Plugin: NMP
   Status: on
   Is SSD: true`
  },
  {
    id: "vmware-esxcli-extents",
    category: "VMware",
    name: "ESXi: Show VMFS Extent Layouts",
    description: "Lists partition extent structures mapping underlying raw storage LUNs to named VMFS datastore structures.",
    syntax: "esxcli storage vmfs extent list",
    example: "esxcli storage vmfs extent list",
    expectedOutput: `Volume Name    VMFS UUID                            Extent Number  Device Name
-------------  -----------------------------------  -------------  ------------------------------------
datastore1     5e384c2a-901d40c2-b9cf-1e9a7dfb2e81              0  naa.600a09803830445474244c454e644679:1`
  },
  {
    id: "vmware-esxcli-rescan",
    category: "VMware",
    name: "ESXi: Rescan HBAs & Storage Adapters",
    description: "Triggers a hypervisor adaptors rescan to discover new LUNs, target paths, and refresh mounted datastore records.",
    syntax: "esxcli storage core adapter rescan --all",
    example: "esxcli storage core adapter rescan --all",
    expectedOutput: "" // Success
  },
  {
    id: "vmware-esxcli-paths",
    category: "VMware",
    name: "ESXi: Display Multipath Path States",
    description: "Lists individual Fibre Channel/iSCSI pathway links status mapping targets to active storage controllers.",
    syntax: "esxcli storage nmp device list",
    example: "esxcli storage nmp device list",
    expectedOutput: `naa.600a09803830445474244c454e644679
   Path Selection Policy: VMW_PSP_RR
   Path Selection Policy Policy Config: {policy=rr,iops=1000}
   Working Paths: vmhba1:C0:T0:L1, vmhba2:C0:T0:L1`
  },
  {
    id: "vmware-esxcli-psp",
    category: "VMware",
    name: "ESXi: Set Path Policy (Round Robin)",
    description: "Changes the storage path policy of a LUN device to Round Robin to distribute active I/O traffic across all active channels.",
    syntax: "esxcli storage nmp device set --device [naa_id] --path-policy VMW_PSP_RR",
    example: "esxcli storage nmp device set --device naa.600a09803830445474244c454e644679 --path-policy VMW_PSP_RR",
    expectedOutput: "" // Success
  },
  {
    id: "vmware-esxcli-volume-mount",
    category: "VMware",
    name: "ESXi: Mount VMFS Datastore",
    description: "Mounts an existing unmounted VMFS volume partition snapshot onto the ESXi host using its label name.",
    syntax: "esxcli storage vmfs volume mount -l \"[datastore_label]\"",
    example: "esxcli storage vmfs volume mount -l \"datastore_prod_01\"",
    expectedOutput: "" // Success
  },
  {
    id: "vmware-esxcli-volume-list",
    category: "VMware",
    name: "ESXi: List Mounted VMFS Datastores",
    description: "Lists all formatted and active VMFS cluster datastores currently mounted on the ESXi node.",
    syntax: "esxcli storage vmfs volume list",
    example: "esxcli storage vmfs volume list",
    expectedOutput: `VMFS UUID                            Volume Name       Extent Number  Mount Point
-----------------------------------  ----------------  -------------  ----------------------------------
5e384c2a-901d40c2-b9cf-1e9a7dfb2e81  datastore_prod_01             0  /vmfs/volumes/datastore_prod_01`
  },
  {
    id: "vmware-vmkfstools-clone",
    category: "VMware",
    name: "ESXi: Clone Virtual Disk (Thin)",
    description: "Copies virtual disk storage structures and converts provisioning properties (e.g. Thick disk to space-saving Thin format).",
    syntax: "vmkfstools -i [source_vmdk] -d thin [destination_vmdk]",
    example: "vmkfstools -i /vmfs/volumes/ds01/VM1/disk.vmdk -d thin /vmfs/volumes/ds02/VM1/disk_clone.vmdk",
    expectedOutput: `Destination disk format: VMFS thin-provisioned
Cloning disk '/vmfs/volumes/ds01/VM1/disk.vmdk'...
Clone: 100% done.`
  },
  {
    id: "vmware-nfs-list",
    category: "VMware",
    name: "ESXi: Show NFS Mount details",
    description: "Lists all remote NAS NFS shares configured and mounted as network datastores on the ESXi platform.",
    syntax: "esxcli storage nfs list",
    example: "esxcli storage nfs list",
    expectedOutput: `Mount Class  Mounted  Host          Share          Share Name
-----------  -------  ------------  -------------  ----------
true         true     192.168.1.50  /vol/nfs_prod  nfs_datastore_01`
  },

  // ==========================================
  // --- POWERSHELL STORAGE COMMANDS ---
  // ==========================================
  {
    id: "powershell-getdisk",
    category: "PowerShell",
    name: "Windows: List Disk Devices",
    description: "Exposes all connected storage drives with system indexes, partition layouts (GPT/MBR), and health statuses.",
    syntax: "Get-Disk",
    example: "Get-Disk",
    expectedOutput: `Number Friendly Name             HealthStatus         OperationalStatus      Total Size Partition Style
------ -------------             ------------         -----------------      ---------- ---------------
0      SAMSUNG NVMe SSD          Healthy              Online                  476.94 GB GPT            
1      NETAPP LUN Storage        Healthy              Online                     2.00 TB GPT`
  },
  {
    id: "powershell-partition-list",
    category: "PowerShell",
    name: "Windows: Show Partition Layouts",
    description: "Exposes detailed partition boundaries and assigned volume drive letters for a targeted physical disk index.",
    syntax: "Get-Partition -DiskNumber [disk_index]",
    example: "Get-Partition -DiskNumber 1",
    expectedOutput: `   DiskPath: \\\\?\\PhysicalDrive1

PartitionNumber  DriveLetter Offset                                       Size Type
---------------  ----------- ------                                       ---- ----
1                E           1048576                                   2.00 TB Basic`
  },
  {
    id: "powershell-initdisk",
    category: "PowerShell",
    name: "Windows: Initialize Raw Disk",
    description: "Prepares raw uninitialized offline drives for partition layouts, configuring GPT tables.",
    syntax: "Initialize-Disk -Number [disk_index] -PartitionStyle GPT",
    example: "Initialize-Disk -Number 1 -PartitionStyle GPT",
    expectedOutput: "" // Success
  },
  {
    id: "powershell-setdisk-online",
    category: "PowerShell",
    name: "Windows: Set Disk Status Online",
    description: "Brings an offline, newly attached SAN or local drive into an active Online operating state.",
    syntax: "Set-Disk -Number [disk_index] -IsOffline $false",
    example: "Set-Disk -Number 1 -IsOffline $false",
    expectedOutput: "" // Success
  },
  {
    id: "powershell-cleardisk",
    category: "PowerShell",
    name: "Windows: Wipe Disk Data & Layouts",
    description: "Destroys all partition blocks, data segments, and structure labels on a targeted drive to restore it to raw state.",
    syntax: "Clear-Disk -Number [disk_index] -RemoveData -Confirm:$false",
    example: "Clear-Disk -Number 1 -RemoveData -Confirm:$false",
    expectedOutput: "" // Success
  },
  {
    id: "powershell-newpartition",
    category: "PowerShell",
    name: "Windows: Create Volume Partition",
    description: "Allocates partition blocks on an initialized disk, assigning the next available drive letter automatically.",
    syntax: "New-Partition -DiskNumber [disk_index] -UseMaximumSize -AssignDriveLetter",
    example: "New-Partition -DiskNumber 1 -UseMaximumSize -AssignDriveLetter",
    expectedOutput: `   DiskPath: \\\\?\\PhysicalDrive1

PartitionNumber  DriveLetter Offset                                       Size Type
---------------  ----------- ------                                       ---- ----
1                E           1048576                                   2.00 TB Basic`
  },
  {
    id: "powershell-formatvol-ntfs",
    category: "PowerShell",
    name: "Windows: Format NTFS Volume",
    description: "Applies the standard NTFS file allocation tables to a partition, setting storage volume labels.",
    syntax: "Format-Volume -DriveLetter [letter] -FileSystem NTFS -NewFileSystemLabel \"[label]\"",
    example: "Format-Volume -DriveLetter E -FileSystem NTFS -NewFileSystemLabel \"DataStore_01\"",
    expectedOutput: `DriveLetter FileSystemLabel FileSystem DriveType HealthStatus SizeRemaining      Size
----------- --------------- ---------- --------- ------------ -------------      ----
E           DataStore_01    NTFS       Fixed     Healthy            1.99 TB   2.00 TB`
  },
  {
    id: "powershell-formatvol-refs",
    category: "PowerShell",
    name: "Windows: Format ReFS Volume",
    description: "Formats a partition using the Resilient File System (ReFS), designed for large virtual disks and SQL datasets.",
    syntax: "Format-Volume -DriveLetter [letter] -FileSystem ReFS -NewFileSystemLabel \"[label]\"",
    example: "Format-Volume -DriveLetter F -FileSystem ReFS -NewFileSystemLabel \"HyperV_VMs\"",
    expectedOutput: `DriveLetter FileSystemLabel FileSystem DriveType HealthStatus SizeRemaining      Size
----------- --------------- ---------- --------- ------------ -------------      ----
F           HyperV_VMs      ReFS       Fixed     Healthy            1.99 TB   2.00 TB`
  },
  {
    id: "powershell-getvolume",
    category: "PowerShell",
    name: "Windows: Read Volume Metrics",
    description: "Displays allocation capacities, remaining free space, file formats, and health conditions across all volumes.",
    syntax: "Get-Volume",
    example: "Get-Volume",
    expectedOutput: `DriveLetter FileSystemLabel FileSystem DriveType HealthStatus SizeRemaining      Size
----------- --------------- ---------- --------- ------------ -------------      ----
C           OS              NTFS       Fixed     Healthy          120.45 GB 476.10 GB
E           DataStore_01    NTFS       Fixed     Healthy            1.99 TB   2.00 TB`
  },
  {
    id: "powershell-physicaldisk",
    category: "PowerShell",
    name: "Windows: Get Physical Hard Drive Status",
    description: "Exposes health metrics, hardware bus interfaces (SAS, NVMe, SATA), media formats (HDD, SSD), and connection statuses.",
    syntax: "Get-PhysicalDisk",
    example: "Get-PhysicalDisk",
    expectedOutput: `Number Friendly Name        SerialNumber  MediaType CanPool HealthStatus OperationalStatus Size
------ -------------        ------------  --------- ------- ------------ ----------------- ----
0      SAMSUNG SSD          S401NX0N418   SSD       False   Healthy      Online            476 GB
1      NETAPP LUN           83044547424   SSD       True    Healthy      Online            2.00 TB`
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { INITIAL_COMMANDS };
}
