const MFE = require('../models/MFE');

class MFEService {
  async createMFE(mfeData) {
    try {
      const mfe = new MFE(mfeData);
      const saved = await mfe.save();
      return {
        _id: saved._id.toString(),
        name: saved.name,
        url: saved.url,
        exposes: saved.exposes || {},
        routes: saved.routes || [],
        version: saved.version,
        isActive: saved.isActive,
        metadata: {
          description: saved.metadata?.description || "",
          owner: saved.metadata?.owner || "",
          tags: saved.metadata?.tags || []
        }
      };
    } catch (error) {
      if (error.code === 11000) {
        throw new Error(`MFE with name '${mfeData.name}' already exists`);
      }
      throw error;
    }
  }

  async getAllMFEs(activeOnly = false) {
    const filter = activeOnly ? { isActive: true } : {};
    const mfes = await MFE.find(filter).sort({ createdAt: -1 });
    
    return mfes.map(mfe => ({
      _id: mfe._id.toString(),
      name: mfe.name,
      url: mfe.url,
      exposes: mfe.exposes || {},
      routes: mfe.routes || [],
      version: mfe.version,
      isActive: mfe.isActive,
      metadata: {
        description: mfe.metadata?.description || "",
        owner: mfe.metadata?.owner || "",
        tags: mfe.metadata?.tags || []
      }
    }));
  }

  async getMFEById(id) {
    const mfe = await MFE.findById(id);
    if (!mfe) {
      throw new Error('MFE not found');
    }
    return {
      _id: mfe._id.toString(),
      name: mfe.name,
      url: mfe.url,
      exposes: mfe.exposes || {},
      routes: mfe.routes || [],
      version: mfe.version,
      isActive: mfe.isActive,
      metadata: {
        description: mfe.metadata?.description || "",
        owner: mfe.metadata?.owner || "",
        tags: mfe.metadata?.tags || []
      }
    };
  }

  async getMFEByName(name) {
    const mfe = await MFE.findOne({ name });
    if (!mfe) {
      throw new Error('MFE not found');
    }
    return {
      _id: mfe._id.toString(),
      name: mfe.name,
      url: mfe.url,
      exposes: mfe.exposes || {},
      routes: mfe.routes || [],
      version: mfe.version,
      isActive: mfe.isActive,
      metadata: {
        description: mfe.metadata?.description || "",
        owner: mfe.metadata?.owner || "",
        tags: mfe.metadata?.tags || []
      }
    };
  }

  async updateMFE(id, updateData) {
    try {
      const mfe = await MFE.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true
      });
      if (!mfe) {
        throw new Error('MFE not found');
      }
      return {
        _id: mfe._id.toString(),
        name: mfe.name,
        url: mfe.url,
        exposes: mfe.exposes || {},
        routes: mfe.routes || [],
        version: mfe.version,
        isActive: mfe.isActive,
        metadata: {
          description: mfe.metadata?.description || "",
          owner: mfe.metadata?.owner || "",
          tags: mfe.metadata?.tags || []
        }
      };
    } catch (error) {
      if (error.code === 11000) {
        throw new Error(`MFE with name '${updateData.name}' already exists`);
      }
      throw error;
    }
  }

  async deleteMFE(id) {
    const mfe = await MFE.findByIdAndDelete(id);
    if (!mfe) {
      throw new Error('MFE not found');
    }
    return {
      _id: mfe._id.toString(),
      name: mfe.name,
      url: mfe.url,
      exposes: mfe.exposes || {},
      routes: mfe.routes || [],
      version: mfe.version,
      isActive: mfe.isActive,
      metadata: {
        description: mfe.metadata?.description || "",
        owner: mfe.metadata?.owner || "",
        tags: mfe.metadata?.tags || []
      }
    };
  }

  async toggleMFEStatus(id) {
    const mfe = await MFE.findById(id);
    if (!mfe) {
      throw new Error('MFE not found');
    }
    mfe.isActive = !mfe.isActive;
    const saved = await mfe.save();
    return {
      _id: saved._id.toString(),
      name: saved.name,
      url: saved.url,
      exposes: saved.exposes || {},
      routes: saved.routes || [],
      version: saved.version,
      isActive: saved.isActive,
      metadata: {
        description: saved.metadata?.description || "",
        owner: saved.metadata?.owner || "",
        tags: saved.metadata?.tags || []
      }
    };
  }

  async getActiveRoutes() {
    const activeMFEs = await MFE.find({ isActive: true }).select('name routes exposes url version');
    
    const allRoutes = [];
    const mfeConfigs = [];

    activeMFEs.forEach(mfe => {
      mfeConfigs.push({
        name: mfe.name,
        url: mfe.url,
        exposes: mfe.exposes || {},
        version: mfe.version
      });

      (mfe.routes || []).forEach(route => {
        allRoutes.push({
          path: route,
          mfeName: mfe.name,
          mfeUrl: mfe.url
        });
      });
    });

    return {
      routes: allRoutes,
      mfes: mfeConfigs
    };
  }

  async searchMFEs(query) {
    const searchRegex = new RegExp(query, 'i');
    const mfes = await MFE.find({
      $or: [
        { name: searchRegex },
        { 'metadata.description': searchRegex },
        { 'metadata.tags': { $in: [searchRegex] } }
      ]
    });
    
    return mfes.map(mfe => ({
      _id: mfe._id.toString(),
      name: mfe.name,
      url: mfe.url,
      exposes: mfe.exposes || {},
      routes: mfe.routes || [],
      version: mfe.version,
      isActive: mfe.isActive,
      metadata: {
        description: mfe.metadata?.description || "",
        owner: mfe.metadata?.owner || "",
        tags: mfe.metadata?.tags || []
      }
    }));
  }
}

module.exports = new MFEService();